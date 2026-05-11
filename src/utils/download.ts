/**
 * Downloads a file from a URL by fetching it as a blob to bypass CORS restrictions.
 * @param url - The direct link to the file/image.
 * @param filename - The desired name for the downloaded file.
 */
export const downloadImage = async (
  url: string,
  filename: string,
): Promise<void> => {
  try {
    const response = await fetch(url);
    if (!response.ok)
      throw new Error(`Failed to fetch: ${response.statusText}`);

    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;

    // Ensure filename is clean and has .jpg extension if missing
    const cleanName = filename.trim().replace(/\s+/g, "_");
    link.download = cleanName.endsWith(".jpg") ? cleanName : `${cleanName}.jpg`;

    document.body.appendChild(link);
    link.click();

    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error("Download helper error:", error);
    // Fallback: Open in new tab if blob fetch fails
    window.open(url, "_blank", "noopener,noreferrer");
  }
};
