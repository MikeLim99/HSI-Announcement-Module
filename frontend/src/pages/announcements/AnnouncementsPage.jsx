import React, { useEffect, useState } from 'react'
import { FiCamera, FiVideo, FiCalendar, FiHeart, FiMessageCircle, FiChevronRight, FiSearch, FiMoreVertical, FiMoreHorizontal } from 'react-icons/fi'
import AnnouncementModal from '../../components/AnnouncementModal'
import AnnouncementsSidebar from '../../components/announcements/AnnouncementsSidebar'
import { useFetchAllAnnouncements } from '../../hooks/announcementHooks/useFetchAllAnnouncement'
import CreateAnnouncement from '../../components/announcements/AnnouncementModal.jsx/createAnnouncement'
import ProfilePic from '../../assets/billGates.jpg';
import { usePostLike } from '../../hooks/announcementHooks/usePostLike'
import { useDeleteAnnouncement } from '../../hooks/announcementHooks/useDeleteAnnouncement'


// Mock data


const alumniSpotlight = {
  name: 'John Michael',
  title: 'Founder & CEO Tech AI',
  image: 'https://i.pravatar.cc/300?img=10',
  quote: 'This company provided me with the skills and network I needed to launch my own startup',
}

export default function AnnouncementsPage() {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [openMenuId, setOpenMenuId] = useState(null);

  // handling state for announcements
  const announcementsData = useFetchAllAnnouncements()
  const [announcements, setAnnouncements] = useState([])
  const { handleLike } = usePostLike();
  const { handleDelete } = useDeleteAnnouncement();
  

  useEffect(() => {
  setAnnouncements(announcementsData)
  }, [announcementsData])

  const handleOpenModal = (announcement) => {
    setSelectedAnnouncement(announcement)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedAnnouncement(null)
  }

  const handleCloseCreateModal = () => {
  setIsCreateModalOpen(false)
}


  return (
    <>
      <div className="flex flex-col gap-6 min-h-full">
        {/* Header Section - Full Width */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">Announcements & Updates</h1>
            <div className="flex items-center gap-4">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white w-64"
                />
              </div>
              <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white">
                <option>Newest</option>
                <option>Oldest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content Area with Sidebars */}
        <div className="flex gap-6">
          {/* Left Sidebar - Navigation */}
          <AnnouncementsSidebar />

          {/* Main Content - Feed */}
          <div className="flex-1 min-w-0">
            {/* Create Announcement */}
            <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
              <div
                className="h-fit w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent mb-3"
                onClick={() => setIsCreateModalOpen(true)}
              >Create Announcement
              </div>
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
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">Found {announcements.length} Matches</p>
            </div>

            {/* Announcements Feed */}
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <div
                  key={announcement.id}
                  className="bg-white rounded-xl p-6 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleOpenModal(announcement)}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={announcement.authorAvatar || ProfilePic}
                      alt={announcement.author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{announcement.author.name}</h3>
                        <h3 className="font-semibold text-gray-900">({announcement.author.role})</h3>
                        <span className="text-xs text-gray-500">{new Date(announcement.createdAt).toLocaleDateString()}</span>
                    <div className='ml-auto relative'>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation()
                          setOpenMenuId((current) =>
                            current === announcement._id ? null : announcement._id
                          )
                        }}
                        className='text-gray-600 hover:text-gray-900'
                      >
                        <FiMoreHorizontal className='w-5 h-5' />
                      </button>
                      
                      {openMenuId === announcement._id && (
                        <div className='absolute right-0 mt-2 bg-white border rounded-lg shadow-lg' onClick={(e) => {e.stopPropagation()}}>
                          <button className='block w-full text-left px-4 py-2 hover:bg-gray-100'>Edit</button>
                          <button className='block w-full text-left px-4 py-2 hover:bg-gray-100' onClick={() => handleDelete(announcement._id, (updatedAnnouncement) => {
                            setAnnouncements(announcements.filter((a) => a._id !== announcement._id));
                            setOpenMenuId(null);
                          })}>Delete</button>
                        </div>
                      )}
                    </div>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        {announcement.icon === 'warning' && <span className="text-accent text-xl">⚠</span>}
                        {announcement.icon === 'building' && <span className="text-teal-600 text-xl">🏢</span>}
                        <h2 className="text-xl font-bold text-gray-900">{announcement.title}</h2>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{new Date(announcement.createdAt).toLocaleDateString()} | {announcement.category}</p>
                      <p className="text-gray-700 leading-relaxed text-justify">{announcement.content}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-accent transition-colors" onClick={(e) => {
                      e.stopPropagation();
                      handleLike(announcement._id, (updatedAnnouncement) => {
                        setAnnouncements(announcements.map((a) =>
                          a._id === updatedAnnouncement._id ? updatedAnnouncement : a
                        ));
                      });
                    }}>
                      <FiHeart className="w-5 h-5" />
                      <span className="text-sm">Like ({announcement.likes.length})</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-accent transition-colors">
                      <FiMessageCircle className="w-5 h-5" />
                      <span className="text-sm">Comment ({announcement.comments.length})</span>
                    </button>
                    <button className="flex items-center gap-2 text-accent hover:text-accent-dark transition-colors ml-auto">
                      <span className="text-sm font-medium">View Full Post</span>
                      <FiChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar - Pinned & Spotlight */}
          <aside className="w-80 flex-shrink-0">
            {/* Pinned Announcements */}
            <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden sticky top-6">
              <div className="bg-[#556B2F] text-white px-4 py-3">
                <h3 className="font-semibold">Pinned Announcements</h3>
              </div>
              <div className="p-4 space-y-4">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <h4 className="font-semibold text-gray-900 mb-1">{announcement.title}</h4>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{announcement.content}</p>
                    <button
                      className="text-sm text-accent hover:text-accent-dark font-medium flex items-center gap-1"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleOpenModal(announcement)
                      }}
                    >
                      View Post <FiChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Alumni Spotlight */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden sticky top-[400px]">
              <div className="bg-[#556B2F] text-white px-4 py-3">
                <h3 className="font-semibold">Alumni Spotlight</h3>
              </div>
              <div className="p-4">
                <img
                  src={alumniSpotlight.image}
                  alt={alumniSpotlight.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h4 className="text-xl font-bold text-gray-900 mb-1">{alumniSpotlight.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{alumniSpotlight.title}</p>
                <p className="text-sm text-gray-700 italic mb-4">"{alumniSpotlight.quote}"</p>
                <button className="w-full bg-[#556B2F] text-white py-2.5 rounded-lg font-medium hover:bg-[#4a5d28] transition-colors flex items-center justify-center gap-2">
                  Read Story <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Modal */}
      <AnnouncementModal announcement={selectedAnnouncement} isOpen={isModalOpen} onClose={handleCloseModal} />
      <CreateAnnouncement isOpen={isCreateModalOpen} onClose={handleCloseCreateModal} />
    </>
  )
}

