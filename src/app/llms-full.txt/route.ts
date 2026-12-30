import { llmsFull, textResponse } from "@/seo/llms";

export const dynamic = "force-static";

export const GET = async () => textResponse(await llmsFull());
