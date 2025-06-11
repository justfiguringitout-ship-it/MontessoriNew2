import React, { useState, useEffect } from 'react';
import api from '../lib/api';
import { X, Plus, Lock, Globe, CheckCircle, Folder, Heart, Star, Palette, Calculator, Loader2 } from 'lucide-react';

const iconMap = {
  Folder: <Folder size={20} className="text-gray-500" />,
  Heart: <Heart size={20} className="text-red-500" />,
  Star: <Star size={20} className="text-yellow-500" />,
  Palette: <Palette size={20} className="text-blue-500" />,
  Calculator: <Calculator size={20} className="text-green-500" />,
};

const Screen5State3SaveToCollection = ({ activity, onClose }) => {
  const [collections, setCollections] = useState([]);
  const [selectedCollectionId, setSelectedCollectionId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showNewCollection, setShowNewCollection] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [newCollectionIcon, setNewCollectionIcon] = useState('Folder');
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const fetchCollections = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/collections');
        setCollections(response.data);
        if (response.data.length > 0) {
          setSelectedCollectionId(response.data[0].id);
        } else {
          setShowNewCollection(true); // If no collections, show create form
        }
      } catch (err) {
        setError('Could not fetch your collections.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCollections();
  }, []);

  const handleSave = async () => {
    setError(null);
    let collectionId = selectedCollectionId;

    if (showNewCollection) {
      if (!newCollectionName.trim()) {
        setError('Please enter a name for the new collection.');
        return;
      }
      setIsSaving(true);
      try {
        const response = await api.post('/collections', { name: newCollectionName, description: `Icon:${newCollectionIcon}` });
        const newCollection = response.data;
        setCollections([...collections, newCollection]);
        collectionId = newCollection.id;
      } catch (err) {
        setError('Failed to create the new collection.');
        setIsSaving(false);
        return;
      }
    }

    if (!collectionId) {
      setError('Please select a collection.');
      return;
    }

    setIsSaving(true);
    try {
      await api.post(`/collections/${collectionId}/items`, { contentId: activity.id });
      setShowSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save this activity.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-lg shadow-xl">
          <Loader2 className="w-8 h-8 animate-spin text-green-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-60 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Save to Collection</h2>
              <p className="text-sm text-gray-500">{activity.title}</p>
            </div>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100"><X size={20} /></button>
        </div>
        <div className="p-6">
          {collections.map(col => (
             <div key={col.id} onClick={() => { setSelectedCollectionId(col.id); setShowNewCollection(false); }}
                  className={`w-full p-3 mb-2 rounded-lg border-2 flex items-center gap-3 cursor-pointer ${selectedCollectionId === col.id && !showNewCollection ? 'border-green-600 bg-green-50' : 'hover:border-gray-300'}`}>
                <input type="radio" name="collection" value={col.id} checked={selectedCollectionId === col.id && !showNewCollection} readOnly className="form-radio h-4 w-4 text-green-600"/>
                {iconMap[col.description?.replace('Icon:', '') || 'Folder']}
                <span>{col.name}</span>
             </div>
          ))}
           <div onClick={() => { setShowNewCollection(true); setSelectedCollectionId(null); }}
                className={`w-full p-3 rounded-lg border-2 flex items-center gap-3 cursor-pointer ${showNewCollection ? 'border-green-600 bg-green-50' : 'hover:border-gray-300'}`}>
               <input type="radio" name="collection" value="new" checked={showNewCollection} readOnly className="form-radio h-4 w-4 text-green-600"/>
               <Plus size={20} className="text-green-600" />
               <span>Create New Collection</span>
           </div>

          {showNewCollection && (
            <div className="mt-4 space-y-4 p-4 bg-gray-50 rounded-lg">
              <input type="text" value={newCollectionName} onChange={(e) => setNewCollectionName(e.target.value)} placeholder="New collection name" className="w-full p-2 border rounded-md"/>
              <div className="flex gap-2">
                {Object.keys(iconMap).map(iconKey => (
                  <button key={iconKey} onClick={() => setNewCollectionIcon(iconKey)} className={`p-2 rounded-lg border-2 ${newCollectionIcon === iconKey ? 'border-green-600' : ''}`}>
                    {iconMap[iconKey]}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {error && <p className="text-red-500 text-sm mt-4">{error}</p>}

        </div>
        <div className="p-6 bg-gray-50 rounded-b-2xl">
          <button onClick={handleSave} disabled={isSaving} className="w-full h-12 rounded-xl bg-green-600 text-white flex items-center justify-center gap-2 hover:bg-green-700 disabled:bg-gray-400">
            {isSaving ? <><Loader2 className="animate-spin" /> Saving...</> : 'Save'}
          </button>
        </div>

        {showSuccess && (
           <div className="absolute top-5 right-5 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
             <CheckCircle size={20} /> Item Saved!
           </div>
        )}
      </div>
    </div>
  );
};

export default Screen5State3SaveToCollection; 