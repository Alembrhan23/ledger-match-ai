// pages/api/parse-receipt.js
import { Client, product } from "mindee";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const mindeeClient = new Client({ apiKey: process.env.MINDEE_API_KEY });

  try {
    const { signedUrl } = req.body;

    if (!signedUrl) {
      return res.status(400).json({ message: "Signed URL is required" });
    }

    const inputDoc = mindeeClient.sourceFromUrl(signedUrl);
    const apiResponse = await mindeeClient.parse(product.ReceiptV4, inputDoc);

    return res.status(200).json(apiResponse.document.inference.prediction);
  } catch (error) {
    console.error("Error calling Mindee API:", error);
    return res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
}
