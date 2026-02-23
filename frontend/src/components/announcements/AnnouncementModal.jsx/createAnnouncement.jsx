import React, { useState } from "react";
import { FiCalendar, FiCamera, FiVideo } from "react-icons/fi";
import { usePostAnnouncement } from "../../../hooks/announcementHooks/usePostAnnouncement.js";

export default function CreateAnnouncement({ isOpen, onClose }) {
  const { formData, handleChange, handleSubmit } = usePostAnnouncement();
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
        <div className="p-10">
            <h1 className="text-xl font-bold mb-10 text-center">Make an Announcement</h1>
          <div className="flex gap-10">
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="h-fit w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent mb-3"
              placeholder="Title of the announcement"
            />
            <select
              name="category"
              value={formData.category} 
              onChange={handleChange}
              className="h-fit w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent mb-3"
            >
              <option value="" disabled>Select Category</option>
              <option value="Company News">Company News</option>
              <option value="Partnerships & Advocacies">Partnerships & Advocacies</option>
              <option value="Policy Changes">Policy Changes</option>
            </select>
          </div>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className="h-fit w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent mb-3"
            placeholder="Content of the announcement"
          />
          <div className="flex gap-4">
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <FiCamera className="w-5 h-5" />
              <span className="text-sm">Photo</span>
            </button>
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <FiVideo className="w-5 h-5" />
              <span className="text-sm">Video</span>
            </button>
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <FiCalendar className="w-5 h-5" />
              <span className="text-sm">Event</span>
            </button>
            <button type="submit" className="ml-auto bg-[#556B2F] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#4a5d28] transition-colors">
              Post
            </button>
          </div>
        </div>
        </form>

      </div>
    </div>
  );
}
