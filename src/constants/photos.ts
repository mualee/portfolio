export const photos = Array.from({ length: 11 }, (_, i) => ({
	number: i + 1,
	src: `/images/mualee${i + 2}.JPG`,
	small: `/images/smalls/mualee${i + 2}.webp`,
}));
