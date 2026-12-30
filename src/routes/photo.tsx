import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Stereo } from '@/components/Stereo'
import { Button } from '@/components/ui/button'
import Navbar from '@/components/Navbar'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export const Route = createFileRoute('/photo')({
  component: PhotoPage,
})

function PhotoPage() {
  const [currentPage, setCurrentPage] = useState(0)
  const [selectedImage, setSelectedImage] = useState<{ id: number; src: string; alt: string } | null>(null)
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
  const imagesPerPage = 9

  // Get available images (you can extend this array as you add more images)
  const availableImages = [
    // { id: 0, src: '/images/mualee.png', alt: 'Mualee' },
    // { id: 1, src: '/images/mualee1.jpg', alt: 'Mualee' },
    // Add more images here as needed:
    { id: 2, src: '/images/mualee2.JPG',small:'/images/smalls/mualee2.webp', alt: 'Mualee' },
    { id: 3, src: '/images/mualee3.JPG', small:'/images/smalls/mualee3.webp', alt: 'Mua lee' },
    { id: 4, src: '/images/mualee4.JPG',   small:'/images/smalls/mualee4.webp', alt: 'Mua lee' },
    { id: 5, src: '/images/mualee5.JPG',   small:'/images/smalls/mualee5.webp', alt: 'ssmilaos' },
    { id: 6, src: '/images/mualee6.JPG',   small:'/images/smalls/mualee6.webp', alt: 'mualee' },
    { id: 7, src: '/images/mualee7.JPG', small:'/images/smalls/mualee7.webp', alt: 'mua lee' },
    { id: 8, src: '/images/mualee8.JPG', small:'/images/smalls/mualee8.webp', alt: 'mua lee' },
    { id: 9, src: '/images/mualee9.JPG', small:'/images/smalls/mualee9.webp', alt: 'ssmilaos staff' },
    { id: 10, src: '/images/mualee10.JPG', small:'/images/smalls/mualee10.webp', alt: 'mualee vf' },
    { id: 11, src: '/images/mualee11.JPG', small:'/images/smalls/mualee11.webp', alt: 'Mua lee vf' },
    { id: 12, src: '/images/mualee12.JPG', small:'/images/smalls/mualee12.webp', alt: 'mualee vf' },
  ]

  const totalPages = Math.ceil(availableImages.length / imagesPerPage)
  const startIndex = currentPage * imagesPerPage
  const currentImages = availableImages.slice(startIndex, startIndex + imagesPerPage)

  const goToNextPage = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0))
  }

  const goToPreviousPage = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1))
  }

  const handleDownload = async () => {
    if (!selectedImage) return
    
    try {
      const response = await fetch(selectedImage.src)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${selectedImage.alt.replace(/\s+/g, '_')}_${selectedImage.id}.jpg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  const handleImageLoad = (id: number) => {
    setLoadedImages((prev) => new Set(prev).add(id))
  }

  return (
    <div className="relative">
        <Navbar />
    <div className="container mx-auto px-5 py-16 md:px-8">
        
      <h1 className="display mb-12 text-5xl md:text-7xl"><Stereo>Photos</Stereo></h1>

      <div>
            {/* Image Grid - 3 columns x 3 rows */}
            <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-3">
              {currentImages.map((img) => (
                <button
                  type="button"
                  key={img.id}
                  aria-label={`Open photo ${img.id - 1}`}
                  className="overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  onClick={() => setSelectedImage(img)}
                >
                  {!loadedImages.has(img.id) && (
                    <Skeleton className="aspect-[4/5] w-full rounded-none" />
                  )}
                  <img
                    src={img.small}
                    alt={img.alt}
                    className={`object-cover w-full aspect-[4/5] ${!loadedImages.has(img.id) ? 'hidden' : ''}`}
                    onLoad={() => handleImageLoad(img.id)}
                  />
                  {/* <div className="p-2 text-sm text-center bg-muted/50">
                    {img.alt}
                  </div> */}
                </button>
              ))}
            </div>

            {/* Image Dialog */}
            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}
              
              >

                  <DialogContent className="w-[90vw]  lg:w-auto lg:max-w-sm">
                <DialogHeader >
                  <DialogTitle>Mualee</DialogTitle>
                 
                </DialogHeader>
                <div className="flex items-center justify-center">
                  <img
                    src={selectedImage?.src}
                    alt={selectedImage?.alt}
                    className="max-h-[70vh] w-auto object-contain rounded-lg"
                  />
                </div>
                <DialogFooter className="gap-2 ">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedImage(null)}
                    aria-label="Close image preview"
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleDownload} aria-label="Download image">
                    Download
                  </Button>
                </DialogFooter>
              </DialogContent>
            
            </Dialog>

            {/* Previous/Next navigation */}
            <div className="flex items-center justify-between mt-6">
              <Button
                variant="outline"
                onClick={goToPreviousPage}
                disabled={totalPages <= 1}
                aria-label="Go to previous page"
              >
                ← Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {currentPage + 1} of {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={goToNextPage}
                disabled={totalPages <= 1}
                aria-label="Go to next page"
              >
                Next →
              </Button>
            </div>
      </div>
    </div>  
    </div>
  
    
  )
}
