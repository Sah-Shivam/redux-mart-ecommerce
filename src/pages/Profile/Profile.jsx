import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../../features/auth/authSelectors';
import profileData from '../../mock/profile/profile.json';
import ordersData from '../../mock/orders/orders.json';
import { formatPrice } from '../../utils/helpers';
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineCalendar,
  HiOutlineLocationMarker,
  HiOutlineBriefcase,
  HiOutlineHeart,
  HiOutlineClipboardList,
  HiOutlineClock,
  HiCheck
} from 'react-icons/hi';

const Profile = () => {
  const userFromStore = useSelector(selectCurrentUser);
  
  // Local state for profile details, preloaded with JSON data and store overrides
  const [profile, setProfile] = useState({
    name: userFromStore?.name || profileData.name,
    email: userFromStore?.email || profileData.email,
    phone: profileData.phone,
    gender: profileData.personalInfo.gender,
    birthday: profileData.personalInfo.birthday,
    occupation: profileData.personalInfo.occupation,
    street: profileData.address.street,
    city: profileData.address.city,
    state: profileData.address.state,
    zipCode: profileData.address.zipCode,
    country: profileData.address.country,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const totalSpending = ordersData
    .filter(order => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + order.totalAmount, 0);

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const userAvatar = userFromStore?.avatar || profileData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=2563EB&color=fff&bold=true`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="mb-8 border-b border-gray-150 dark:border-dark-border/50 pb-5">
        <h1 className="text-3xl font-black font-display tracking-tight text-gray-950 dark:text-gray-50">
          My Account Profile
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
          View details, customize addresses, and manage your billing parameters.
        </p>
      </div>

      {saveSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/40 rounded-xl text-emerald-800 dark:text-emerald-400 font-bold text-xs flex items-center gap-2 animate-slideDown">
          <HiCheck className="w-5 h-5 text-emerald-600" />
          <span>Profile records updated successfully! (Mock Action Saved)</span>
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Summary Card & Statistics */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6 text-center shadow-sm relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-r from-blue-600 to-indigo-600" />
            <div className="relative pt-6 flex flex-col items-center">
              <img
                src={userAvatar}
                alt={profile.name}
                className="w-24 h-24 rounded-full border-4 border-white dark:border-dark-card object-cover shadow-md"
              />
              <h2 className="mt-4 font-black text-lg text-gray-950 dark:text-gray-50 font-display">
                {profile.name}
              </h2>
              <span className="text-xs text-gray-400 font-medium">{profile.occupation || 'Preferred Customer'}</span>
              
              <div className="mt-6 flex items-center gap-1.5 px-3.5 py-1 bg-gray-50 dark:bg-dark-bg border border-gray-100 dark:border-dark-border rounded-full text-3xs font-extrabold uppercase text-gray-450 tracking-wider">
                <HiOutlineClock className="w-3.5 h-3.5" />
                Member Since: {new Date(profileData.memberSince).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
              </div>
            </div>
          </div>

          {/* Key account statistics */}
          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6 shadow-sm space-y-4 font-bold">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">Account Summary</h3>
            <div className="space-y-3.5 text-xs text-gray-700 dark:text-gray-300">
              <div className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-dark-border/40">
                <div className="flex items-center gap-2">
                  <HiOutlineClipboardList className="w-4.5 h-4.5 text-blue-500" />
                  <span>Placed Orders</span>
                </div>
                <span className="font-black text-gray-950 dark:text-gray-50">{ordersData.length}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-dark-border/40">
                <div className="flex items-center gap-2">
                  <HiOutlineHeart className="w-4.5 h-4.5 text-rose-500" />
                  <span>Saved Items</span>
                </div>
                <span className="font-black text-gray-950 dark:text-gray-50">{profileData.stats.wishlistItems}</span>
              </div>

              <div className="flex justify-between items-center py-2">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-500 font-black text-base">$</span>
                  <span>Total Spent</span>
                </div>
                <span className="font-black text-gray-950 dark:text-gray-50 text-sm">{formatPrice(totalSpending)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - User details form */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100 dark:border-dark-border/50">
              <h3 className="text-lg font-bold font-display text-gray-950 dark:text-gray-50">
                Personal Information
              </h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold active:scale-95 transition-all"
                >
                  Edit Profile
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-gray-250 dark:border-dark-border text-gray-650 dark:text-gray-350 hover:bg-gray-50 dark:hover:bg-dark-bg rounded-xl text-xs font-bold active:scale-95 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold active:scale-95 transition-all"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>

            <form onSubmit={handleSave} className="space-y-8 font-bold text-xs text-gray-700 dark:text-gray-300">
              
              {/* Personal Details Subsection */}
              <div className="space-y-5">
                <h4 className="text-2xs font-extrabold uppercase text-gray-400 tracking-wider">Identity & Contact</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-gray-400">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl pl-10 pr-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                      />
                      <HiOutlineUser className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400">Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        disabled={true} // Email should generally be uneditable for mock simplicity
                        value={profile.email}
                        className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl pl-10 pr-4 py-3 opacity-60 focus:outline-none font-semibold text-gray-800 dark:text-gray-200"
                      />
                      <HiOutlineMail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400">Phone Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl pl-10 pr-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                      />
                      <HiOutlinePhone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400">Occupation</label>
                    <div className="relative">
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={profile.occupation}
                        onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                        className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl pl-10 pr-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                      />
                      <HiOutlineBriefcase className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400">Gender</label>
                    <select
                      disabled={!isEditing}
                      value={profile.gender}
                      onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-850 dark:text-gray-200"
                    >
                      <option>Female</option>
                      <option>Male</option>
                      <option>Non-Binary</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400">Birthday</label>
                    <div className="relative">
                      <input
                        type="date"
                        disabled={!isEditing}
                        value={profile.birthday ? profile.birthday.split('T')[0] : ''}
                        onChange={(e) => setProfile({ ...profile, birthday: e.target.value + 'T00:00:00Z' })}
                        className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl pl-10 pr-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                      />
                      <HiOutlineCalendar className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Address Subsection */}
              <div className="space-y-5 pt-4 border-t border-gray-100 dark:border-dark-border/50">
                <h4 className="text-2xs font-extrabold uppercase text-gray-400 tracking-wider">Default Shipping Address</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-gray-400">Street Address</label>
                    <div className="relative">
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={profile.street}
                        onChange={(e) => setProfile({ ...profile, street: e.target.value })}
                        className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl pl-10 pr-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                      />
                      <HiOutlineLocationMarker className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400">City</label>
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={profile.city}
                      onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400">State / Region</label>
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={profile.state}
                      onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-400">Zip / Postal Code</label>
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={profile.zipCode}
                      onChange={(e) => setProfile({ ...profile, zipCode: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                    />
                  </div>

                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-gray-400">Country</label>
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={profile.country}
                      onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-gray-800 dark:text-gray-200"
                    />
                  </div>
                </div>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
