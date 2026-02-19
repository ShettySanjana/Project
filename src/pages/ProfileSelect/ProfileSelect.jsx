import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEdit2 } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useDispatch, useSelector } from 'react-redux';
import { setProfile } from '../../redux/slices/profileSlice';
import toast from 'react-hot-toast';
import './ProfileSelect.css';

const AVATARS = ['default', 'avatar1', 'avatar2', 'avatar3', 'avatar4'];

export default function ProfileSelect() {
  const { user, updateProfiles } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(null);
  const [newName, setNewName] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [addName, setAddName] = useState('');
  const [addAvatar, setAddAvatar] = useState('default');
  const [addKid, setAddKid] = useState(false);

  const profiles = user?.profiles || [];

  const handleSelect = (profile) => {
    dispatch(setProfile(profile));
    navigate('/browse');
  };

  const handleEdit = (profile, e) => {
    e.stopPropagation();
    setEditing(profile.id);
    setNewName(profile.name);
  };

  const handleSaveEdit = () => {
    if (!newName.trim()) return;
    const updated = profiles.map((p) => (p.id === editing ? { ...p, name: newName.trim() } : p));
    updateProfiles(updated);
    setEditing(null);
    setNewName('');
    toast.success('Profile updated');
  };

  const handleAddProfile = () => {
    if (!addName.trim() || profiles.length >= 5) return;
    const newProfile = {
      id: String(Date.now()),
      name: addName.trim(),
      avatar: addAvatar,
      kidMode: addKid,
    };
    updateProfiles([...profiles, newProfile]);
    setShowAdd(false);
    setAddName('');
    setAddAvatar('default');
    setAddKid(false);
    toast.success('Profile added');
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (profiles.length <= 1) {
      toast.error('Cannot delete last profile');
      return;
    }
    const updated = profiles.filter((p) => p.id !== id);
    updateProfiles(updated);
    setEditing(null);
    toast.success('Profile removed');
  };

  return (
    <div className="profile-select-page min-h-screen flex items-center justify-center p-5">
      <div className="profile-content text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-normal mb-12">Who's watching?</h1>
        <div className="profiles-grid flex flex-wrap gap-6 justify-center mb-12">
          {profiles.map((p) => (
            <div
              key={p.id}
              className="profile-card group cursor-pointer transition-transform hover:scale-105 flex-shrink-0 w-36"
              onClick={() => (editing ? null : handleSelect(p))}
            >
              {editing === p.id ? (
                <div className="profile-edit bg-netflix-dark p-3 rounded" onClick={(e) => e.stopPropagation()}>
                  <input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Profile name"
                    className="w-full px-3 py-2 mb-3 bg-[#333] rounded text-white"
                    autoFocus
                  />
                  <div className="flex gap-2 flex-wrap">
                    <button onClick={handleSaveEdit} className="flex-1 py-2 bg-netflix-red rounded text-sm">Save</button>
                    <button onClick={() => setEditing(null)} className="flex-1 py-2 bg-netflix-red rounded text-sm">Cancel</button>
                    <button onClick={(e) => handleDelete(p.id, e)} className="py-2 bg-[#666] rounded text-sm">Delete</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="profile-avatar-large w-36 h-36 rounded-lg bg-netflix-red flex items-center justify-center mx-auto mb-3 text-5xl font-bold relative">
                    {p.name[0]}
                    {p.kidMode && <span className="absolute bottom-2 right-2 text-xs px-1.5 py-0.5 bg-netflix-red rounded">Kids</span>}
                  </div>
                  <span className="block text-netflix-gray text-lg group-hover:text-white transition">{p.name}</span>
                  <button
                    className="edit-btn absolute top-2 right-2 p-1.5 rounded bg-black/60 text-white opacity-0 hover:opacity-100 transition"
                    onClick={(e) => handleEdit(p, e)}
                    aria-label="Edit profile"
                  >
                    <FiEdit2 size={16} />
                  </button>
                </>
              )}
            </div>
          ))}
          {profiles.length < 5 && (
            <div className="profile-card add group cursor-pointer flex-shrink-0 w-36" onClick={() => setShowAdd(true)}>
              <div className="add-icon w-36 h-36 rounded-lg border-2 border-netflix-gray flex items-center justify-center mx-auto mb-3 text-netflix-gray group-hover:border-white group-hover:bg-white group-hover:text-netflix-black transition">
                <FiPlus size={48} />
              </div>
              <span className="block text-netflix-gray text-lg">Add Profile</span>
            </div>
          )}
        </div>
        <button
          className="manage-btn px-6 py-3 bg-transparent text-netflix-gray border border-netflix-gray text-base tracking-wider hover:text-white hover:border-white transition"
          onClick={() => navigate('/browse')}
        >
          Manage Profiles
        </button>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setShowAdd(false)}>
          <div className="modal bg-netflix-dark p-8 rounded max-w-md w-[90%]" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-5">Add Profile</h2>
            <input
              placeholder="Profile name"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
              className="w-full px-4 py-3 mb-4 bg-[#333] rounded text-white"
            />
            <div className="flex gap-3 mb-4 justify-center">
              {AVATARS.map((a) => (
                <button
                  key={a}
                  className={`w-12 h-12 rounded-full bg-[#333] text-white font-semibold transition ${addAvatar === a ? 'bg-netflix-red border-2 border-white' : ''}`}
                  onClick={() => setAddAvatar(a)}
                >
                  {a[0].toUpperCase()}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 mb-5 cursor-pointer">
              <input type="checkbox" checked={addKid} onChange={(e) => setAddKid(e.target.checked)} />
              Kid-friendly profile
            </label>
            <div className="flex gap-3">
              <button onClick={handleAddProfile} disabled={!addName.trim()} className="flex-1 py-3 bg-netflix-red rounded font-semibold">
                Add
              </button>
              <button onClick={() => setShowAdd(false)} className="flex-1 py-3 bg-[#333] rounded font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
