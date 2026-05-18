import Trueback from "trueback-sdk";

export const trueback = new Trueback({
  apiKey: process.env.NEXT_PUBLIC_TRUEBACK_API_KEY!,
});
