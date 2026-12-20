"use client";

import { useState } from "react";

export default function ProfileAvatar() {
  const [showSmile, setShowSmile] = useState(false);

  return (
    <button
      type="button"
      aria-label="Use smile avatar"
      aria-pressed={showSmile}
      onClick={() => setShowSmile((current) => !current)}
      className="block size-14 cursor-pointer overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <img
        src={showSmile ? "/images/smile-avatar.svg" : "/images/avatar-childhood.webp"}
        alt=""
        width={56}
        height={56}
        className="size-full object-cover"
      />
    </button>
  );
}
