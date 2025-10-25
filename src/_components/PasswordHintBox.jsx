import React from "react";

const PasswordHintBox = () => {
  const hints = [
    "At least 8 characters",
    "Use both uppercase and lowercase letters",
    "Include at least one number",
    "Add a special character (!, @, #, etc.)"
  ];

  return (
    <div className="p-4 rounded-md text-sm opacity-60 bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 ">
      <ul className="list-disc list-inside space-y-1">
        {hints.map((hint, index) => (
          <li key={index}>{hint}</li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordHintBox;
