import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import UploadZone from "./UploadZone";
import Gallery from "./Gallery";
import LoadingOverlay from "./LoadingOverlay";
import ErrorHandler from "./ErrorHandler";
import SuccessNotification from "./SuccessNotification";

function Upload() {
  // Local state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [totalFiles, setTotalFiles] = useState(0);
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // MOCK: empty array instead of useCloudinaryLinks
  const cloudinaryLinks = [];

  const appName = "FreeFeel Upload";
  const appDescription =
    "Lightning-fast file uploads with unlimited storage. Drag, drop, and share your media instantly.";

  const handleFileUpload = async (files) => {
    console.log(files);
  };

  const handleDeleteFile = async (file) => {
    console.log(file);
  };

  const handleDeleteAll = () => {
    console.log("Delete all files");
  };

  const clearError = () => setError(null);
  const clearSuccess = () => setShowSuccess(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f4f4f4] via-gray-50 to-[#f4f4f4] dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <motion.h1
              className="text-5xl md:text-6xl font-bold mb-4 text-red-500 dark:text-red-400"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {appName}
            </motion.h1>
            <motion.p
              className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {appDescription}
            </motion.p>
          </div>

          <UploadZone onFileUpload={handleFileUpload} isUploading={isUploading} />

          <AnimatePresence>
            {cloudinaryLinks.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-16"
              >
                <Gallery
                  onDeleteFile={handleDeleteFile}
                  deleteAll={handleDeleteAll}
                  files={cloudinaryLinks.map((file) => ({
                    ...file,
                    secure_url: file.url,
                    created_at: file.uploadedAt,
                    resource_type: file.url.match(/\.(mp4|mov|avi|webm)$/i)
                      ? "video"
                      : "image",
                    bytes: file.bytes || 0,
                  }))}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      <LoadingOverlay
        isVisible={isUploading}
        progress={uploadProgress}
        currentFile={currentFileIndex}
        totalFiles={totalFiles}
      />
      <ErrorHandler error={error} onClear={clearError} />
      <SuccessNotification
        isVisible={showSuccess}
        message={successMessage}
        onClear={clearSuccess}
      />
    </div>
  );
}

export default Upload;
