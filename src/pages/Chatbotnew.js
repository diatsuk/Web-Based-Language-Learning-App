useEffect(() => {
  const fetchWords = async () => {
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/savedwords', {
        credentials: 'include',
      });
      if (!res.ok) {
        const msg = `fail to load words (${res.status})`;
        setError(msg);
        setWords([]);
        return;
      }
      const data = await res.json();
      setWords(Array.isArray(data) ? data : data.words || []);
    } catch (err) {
      console.error('error loading', err);
      setWords([]);
    } finally {
      setLoading(false);
    }
  };
  fetchWords();
}, []);

const addWord = async () => {
  setError('');
  if (!newWord.trim()) return;
  try {
    const res = await fetch('http://localhost:5000/api/savedwords', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ word: newWord, translation, notes }),
    });
    if (!res.ok) {
      const msg = `Fail to add word (${res.status})`;
      setError(msg);
      return;
    }
    const data = await res.json();
    setWords(prev => [...prev, data]);
    setNewWord('');
    setTranslation('');
    setNotes('');
  } catch (err) {
    console.error('Error adding word:', err);
  }
};


const deleteWord = async (id) => {
  setError('');
  try {
    const res = await fetch(`http://localhost:5000/api/savedwords/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (!res.ok) {
      const msg = `Fail to delete word (${res.status})`;
      setError(msg);
      return;
    }
    setWords(prev => prev.filter(w => w._id !== id));
  } catch (err) {
    console.error('Error deleting word:', err);
  }
};