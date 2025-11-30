import React, { useState, useEffect, useRef } from 'react';
import { Volume2, RotateCcw, Play, Plus, X, Check, AlertCircle } from 'lucide-react';

const AudioSpellingTest = () => {
  const wordSets = {
    'section1-5': ['build', 'building', 'care', 'cheap', 'cheapest', 'child', 'childless', 'cloud', 'cloudless', 'equal', 'glory', 'happy', 'unhappy', 'light', 'lightest', 'lighting', 'listen', 'listening', 'lock', 'misquote', 'people', 'quote', 'rebuild', 'repack', 'research', 'resource', 'review', 'right', 'search', 'sign', 'sleep', 'sleepless', 'sort', 'source', 'spell', 'spelling', 'straight', 'straightest', 'stretch', 'stretching', 'study', 'unequal', 'uneven', 'view', 'wander', 'wandering', 'write'],
    'section6-10': ['answer', 'author', 'boldness', 'break', 'careless', 'caught', 'charge', 'charging', 'choice', 'choking', 'clouded', 'curable', 'darkness', 'farmer', 'fight', 'finest', 'grudge', 'helped', 'helplessness', 'hopeless', 'largest', 'likable', 'likeness', 'listened', 'longer', 'lovable', 'might', 'mistake', 'nicer', 'picture', 'please', 'port', 'portable', 'present', 'preserving', 'preview', 'prewash', 'question', 'quiet', 'quieter', 'quietest', 'quietness', 'quoting', 'rebuilding', 'remarkable', 'repainted', 'ripeness', 'ripest', 'school', 'searching', 'serve', 'shining', 'sleeping', 'sleeplessness', 'soreness', 'sorted', 'staging', 'story', 'stretchable', 'stretched', 'style', 'styled', 'thought', 'thoughtlessness', 'timeless', 'together', 'unbreakable', 'unending', 'unwashable', 'usable', 'useless', 'voice', 'washable', 'world', 'writing', 'wrong'],
    'section11-15': ['authoring', 'bench', 'biggest', 'blissful', 'busy', 'chalk', 'coldly', 'darken', 'define', 'defined', 'delight', 'delightful', 'depart', 'departed', 'different', 'dragging', 'final', 'fitness', 'flopping', 'formal', 'freshen', 'helpful', 'helpfully', 'here', 'hopelessly', 'hopelessness', 'hoping', 'lighten', 'lightly', 'madly', 'madness', 'misshaped', 'noise', 'notable', 'note', 'package', 'passage', 'person', 'pinch', 'prove', 'pure', 'purest', 'quietly', 'quotable', 'refined', 'rental', 'replaced', 'resourceful', 'runner', 'running', 'saddest', 'sadly', 'sailboat', 'serving', 'several', 'sketch', 'speak', 'starred', 'stopped', 'straighter', 'swimming', 'thoughtful', 'thoughtlessly', 'through', 'twice', 'unequally', 'unlikely', 'unproven', 'verbal', 'watering', 'widely', 'widest', 'worthless', 'wreck', 'wreckage', 'brownish', 'carelessly', 'carry', 'childish', 'choppy', 'cloudy', 'dressy', 'dripped', 'fancy', 'farming', 'finely'],
    'section16-20': ['brownish', 'carelessly', 'carry', 'childish', 'choppy', 'cloudy', 'dressy', 'dripped', 'fancy', 'farming', 'finely', 'foolish', 'frosty', 'furry', 'global', 'golden', 'grabbed', 'gummy', 'hole', 'jumpy', 'length', 'misspell', 'misspelling', 'noisy', 'normal', 'personal', 'planning', 'presented', 'preserved', 'puppy', 'rainy', 'reformed', 'refreshed', 'reserve', 'rosy', 'sadness', 'selfish', 'selfishly', 'selfishness', 'shiny', 'shopper', 'skate', 'sleepy', 'speaker', 'spinning', 'starring', 'stony', 'storable', 'straighten', 'strength', 'strengthen', 'sturdy', 'sunny', 'swimmer', 'thoughtfulness'],
    'section21-25': ['tribal', 'unneeded', 'usage', 'valuable', 'value', 'warmest', 'whole', 'wiry', 'wrapper', 'bared', 'baring', 'biggest', 'cared', 'carefully', 'childishly', 'coat', 'copied', 'copying', 'deserved', 'designer', 'dined', 'diner', 'dining', 'equally', 'faultless', 'fired', 'float', 'fudge', 'funny', 'goat', 'graceful', 'hopeful', 'lately', 'lengthy', 'mighty', 'misjudge', 'nice', 'pitiful', 'playful', 'pleasing', 'proven', 'proving', 'purely', 'really', 'related', 'rented', 'renter', 'renting', 'researcher', 'restlessness', 'safely', 'sail', 'served', 'server', 'serving', 'shopping', 'skating', 'spotless', 'stately', 'stepping', 'stylish', 'teacher', 'throat', 'trace', 'unplanned', 'vary', 'winner', 'wonderfully', 'worldly'],
    'section26-30': ['arms', 'boats', 'box', 'brushes', 'bushes', 'careful', 'carried', 'catches', 'classes', 'coats', 'conform', 'confront', 'consign', 'crashes', 'crier', 'dealer', 'delighted', 'denied', 'design', 'disease', 'dishes', 'dresses', 'dried', 'dropping', 'drying', 'easy', 'fanciest', 'fanciful', 'farms', 'fighter', 'finally', 'formally', 'formless', 'forms', 'fox', 'friendliness', 'friends', 'glasses', 'goats', 'gracefully', 'happiness', 'harmlessly', 'hopefully', 'hurried', 'inform', 'informed', 'inland', 'intake', 'lights', 'likeliest', 'lunches', 'matches', 'messes', 'mistaken', 'motors', 'nicely', 'nights', 'pinches', 'plants', 'player', 'points', 'predated', 'presses', 'previewed', 'questions', 'reporter', 'restful', 'restfully', 'restless', 'restlessly', 'rooms', 'sadden', 'schools', 'scratch', 'shops', 'speeches', 'stars', 'stayed', 'stretches', 'studied', 'studying', 'sturdier', 'sturdiness', 'tails', 'tax', 'trips', 'trying', 'unpreserved', 'useful', 'uselessly', 'very', 'washes', 'wishes', 'worried'],
    'section31-35': ['benches', 'boxes', 'boxing', 'changing', 'children'],
    'section36-40': ['civilly', 'claim', 'claims', 'confine', 'conforming', 'constrict', 'crying', 'defining', 'degrade', 'denial', 'depressing', 'deserve', 'fail', 'foxes', 'girlishness', 'happiest', 'happily', 'hotly', 'informer', 'inhuman', 'inside', 'leave', 'likeliness', 'lone', 'lucky', 'maddest', 'main', 'motoring', 'move', 'nail', 'neat', 'neatly', 'normally', 'patches', 'pitied', 'planned', 'planner', 'preplanned', 'reaches', 'reinstate', 'resign', 'sick', 'signs', 'snail', 'sprayed', 'stitches', 'taxes', 'trail', 'trapper', 'tried', 'turn', 'unclaimed', 'undrinkable', 'unlikeliness', 'varied', 'whose', 'worrying', 'worthy', 'blow', 'breakable', 'carrying', 'conserve', 'depressed', 'easily', 'flow', 'foolishly', 'forcefully', 'grow', 'incurable', 'invaluable', 'know', 'loan', 'lonely', 'low', 'misplaced', 'nails', 'pointless', 'rail', 'refine', 'remain', 'remaining', 'reserved', 'show', 'sturdiest', 'throw']
  };

  const [currentSection, setCurrentSection] = useState('section11-15');
  const [words, setWords] = useState(wordSets['section11-15']);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [correctWords, setCorrectWords] = useState(new Set());
  const [incorrectWords, setIncorrectWords] = useState(new Set());
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showSectionManager, setShowSectionManager] = useState(false);
  const [mode, setMode] = useState('audio');

  const [paragraph, setParagraph] = useState('');
  const [originalParagraph, setOriginalParagraph] = useState('');
  const [mistakes, setMistakes] = useState([]);
  const [userParagraph, setUserParagraph] = useState('');
  const [remainingMistakes, setRemainingMistakes] = useState(0);
  const [proofreadComplete, setProofreadComplete] = useState(false);
  const [foundMistakes, setFoundMistakes] = useState([]);
  const [usedParagraphIndices, setUsedParagraphIndices] = useState([]);

  const inputRef = useRef(null);
  const currentWord = words[currentIndex];

  const generateProofreadingChallenge = () => {
    const sectionWords = wordSets[currentSection];

    // Complete, coherent paragraphs that make sense
    const paragraphTemplates = [
      "Last summer, my family took a trip to the mountains. We hiked for hours and finally reached the peak just before sunset. The view from the top was absolutely breathtaking. On the way down, we stopped to rest by a clear stream.",
      
      "The library was my favorite place to visit after school. I would spend hours reading adventure stories and learning about different countries. The librarian always helped me find the perfect book. Sometimes I would lose track of time completely.",
      
      "My neighbor has a beautiful garden full of colorful flowers. She works in it every morning, watering the plants and pulling weeds. The garden attracts butterflies and bees all summer long. I often sit on my porch just to admire her hard work.",
      
      "Yesterday we had a science experiment in class. We mixed different liquids together to see what would happen. Some combinations created bubbles while others changed colors. Everyone was excited to record their observations in their notebooks.",
      
      "The new restaurant downtown serves delicious pizza. My friends and I went there last weekend to celebrate a birthday. The chef came out to talk to us about the ingredients. We all agreed it was the best meal we had in months.",
      
      "My little brother is learning to ride a bike without training wheels. At first he was nervous and kept asking for help. After several tries, he finally rode all the way down the driveway by himself. We all cheered when he reached the end.",
      
      "During winter break, we visited our grandparents on their farm. They showed us how to feed the chickens and collect eggs from the henhouse. In the afternoon, we helped them bake cookies in their warm kitchen. It was wonderful to spend time with them.",
      
      "The school play was a huge success this year. Students practiced their lines for weeks before opening night. The costumes looked amazing under the bright stage lights. Parents and teachers gave a standing ovation at the end.",
      
      "My dog loves to play fetch in the backyard. Every time I throw the ball, he runs as fast as he can to catch it. Sometimes he gets distracted by squirrels in the trees. But he always comes back wagging his tail happily.",
      
      "The museum had a special exhibit about ancient Egypt. We saw real mummies and learned about how pyramids were built. The tour guide explained the meaning of hieroglyphics on the walls. It made history feel alive and fascinating.",
      
      "Our teacher announced a field trip to the aquarium next month. Everyone was excited to see the sharks and dolphins up close. We had to turn in permission slips by Friday. The whole class has been counting down the days.",
      
      "On Saturday mornings, I help my dad wash the car. First we spray it with the hose to get rid of the dirt. Then we scrub it with soapy sponges until it is shiny. Finally, we dry it off with soft towels.",
      
      "The basketball game went into overtime last night. Both teams played their hardest until the final buzzer. The crowd was on their feet cheering for every basket. In the end, the home team won by just two points.",
      
      "My aunt is a professional photographer who travels all over the world. She takes pictures of mountains, oceans, and cities. Last month she sent us photos from her trip to Japan. The cherry blossoms in her pictures were stunning.",
      
      "The camping trip was full of adventure from start to finish. We pitched our tent near a lake and went fishing before dinner. At night we roasted marshmallows and told stories around the campfire. Sleeping under the stars was an unforgettable experience."
    ];

    // Reset if we've used all paragraphs
    let availableIndices = [...Array(paragraphTemplates.length).keys()].filter(
      i => !usedParagraphIndices.includes(i)
    );
    
    if (availableIndices.length === 0) {
      setUsedParagraphIndices([]);
      availableIndices = [...Array(paragraphTemplates.length).keys()];
    }

    let para = '';
    let actualMisspellings = [];
    let attempts = 0;
    let selectedIndex = -1;
    
    // Keep trying different paragraphs until we get at least 2 mistakes
    while (actualMisspellings.length < 2 && attempts < availableIndices.length) {
      // Pick a random unused paragraph
      const randomAvailableIndex = Math.floor(Math.random() * availableIndices.length);
      selectedIndex = availableIndices[randomAvailableIndex];
      availableIndices.splice(randomAvailableIndex, 1);
      attempts++;
      
      const selectedParagraph = paragraphTemplates[selectedIndex];
      
      // Find words from the section that appear in this paragraph
      const wordsInParagraph = [];
      const paragraphLower = selectedParagraph.toLowerCase();
      
      sectionWords.forEach(word => {
        const regex = new RegExp(`\\b${word.toLowerCase()}\\b`, 'i');
        if (paragraphLower.match(regex)) {
          wordsInParagraph.push(word);
        }
      });

      if (wordsInParagraph.length >= 2) {
        para = selectedParagraph;
        actualMisspellings = [];
        
        const numMistakes = Math.min(Math.floor(Math.random() * 2) + 2, wordsInParagraph.length);
        const shuffled = [...wordsInParagraph].sort(() => Math.random() - 0.5);
        
        for (let i = 0; i < numMistakes && actualMisspellings.length < numMistakes; i++) {
          const word = shuffled[i];
          const misspelled = misspellWord(word);
          
          // Only proceed if we actually created a misspelling
          if (misspelled.toLowerCase() !== word.toLowerCase()) {
            const regex = new RegExp(`\\b${word}\\b`, 'i');
            const match = para.match(regex);
            
            if (match) {
              const originalWord = match[0];
              const isCapitalized = originalWord[0] === originalWord[0].toUpperCase();
              const wrongWord = isCapitalized 
                ? misspelled.charAt(0).toUpperCase() + misspelled.slice(1)
                : misspelled;
              
              // Replace only the first occurrence
              para = para.replace(regex, wrongWord);
              actualMisspellings.push({
                correct: originalWord,
                wrong: wrongWord
              });
            }
          }
        }
      }
    }
    
    // Final fallback: create mistakes in common words if we still have none
    if (actualMisspellings.length < 2) {
      para = "The students were studying their spelling words carefully. They practiced writing each word several times. Learning proper spelling takes time and effort. Everyone was hoping to do well on the test.";
      
      para = para.replace(/studying/i, 'studyng');
      para = para.replace(/carefully/i, 'carefuly');
      para = para.replace(/spelling/i, 'speling');
      
      actualMisspellings = [
        { correct: 'studying', wrong: 'studyng' },
        { correct: 'carefully', wrong: 'carefuly' },
        { correct: 'spelling', wrong: 'speling' }
      ];
      selectedIndex = -1; // Don't track fallback paragraph
    }

    // Track which paragraph we used
    if (selectedIndex >= 0) {
      setUsedParagraphIndices(prev => [...prev, selectedIndex]);
    }

    setParagraph(para);
    setOriginalParagraph(para);
    setUserParagraph(para);
    setMistakes(actualMisspellings);
    setRemainingMistakes(actualMisspellings.length);
    setProofreadComplete(false);
    setFoundMistakes([]);
  };

  const readParagraphAloud = () => {
    if ('speechSynthesis' in window && paragraph) {
      speechSynthesis.cancel();
      // Read the corrected version (with mistakes fixed)
      let correctedText = originalParagraph;
      mistakes.forEach(mistake => {
        const regex = new RegExp(`\\b${mistake.wrong}\\b`, 'gi');
        correctedText = correctedText.replace(regex, mistake.correct);
      });
      
      const utterance = new SpeechSynthesisUtterance(correctedText);
      utterance.rate = 0.8;
      utterance.volume = 0.9;
      speechSynthesis.speak(utterance);
    }
  };

  const misspellWord = (word) => {
    const strategies = [
      (w) => w.replace(/ness$/, 'nes'),
      (w) => w.replace(/ing$/, 'in'),
      (w) => w.replace(/ed$/, 'd'),
      (w) => w.replace(/ly$/, 'ley'),
      (w) => w.replace(/ful$/, 'full'),
      (w) => w.replace(/y$/, 'ie'),
      (w) => w.replace(/ie/, 'ei'),
      (w) => w.replace(/ei/, 'ie'),
      (w) => w.length > 4 ? w.slice(0, -2) + w.slice(-1) : w.slice(0, -1),
      (w) => w.replace(/oo/, 'o'),
      (w) => w.replace(/ee/, 'e'),
      (w) => w.replace(/ll/, 'l'),
      (w) => w.replace(/ss/, 's'),
      (w) => w.replace(/less$/, 'les')
    ];

    let attempts = 0;
    let misspelled = word;
    
    while (misspelled === word && attempts < 5) {
      const strategy = strategies[Math.floor(Math.random() * strategies.length)];
      misspelled = strategy(word);
      attempts++;
    }
    
    return misspelled === word ? word.slice(0, -1) : misspelled;
  };

  const checkProofreading = () => {
    // Extract all words from both paragraphs
    const userWordsArray = userParagraph.toLowerCase().match(/\b[a-z]+\b/gi) || [];
    const originalWordsArray = originalParagraph.toLowerCase().match(/\b[a-z]+\b/gi) || [];
    const newFoundMistakes = [];

    let correctedCount = 0;
    
    // Check each mistake to see if it's been corrected
    mistakes.forEach(mistake => {
      const wrongWord = mistake.wrong.toLowerCase();
      const correctWord = mistake.correct.toLowerCase();
      
      // Check if the wrong word is no longer in the user's paragraph
      // and the correct word is now present
      const wrongStillPresent = userWordsArray.includes(wrongWord);
      const correctNowPresent = userWordsArray.includes(correctWord);
      
      if (!wrongStillPresent && correctNowPresent) {
        correctedCount++;
        newFoundMistakes.push(mistake.correct);
      }
    });

    setFoundMistakes(newFoundMistakes);
    const remaining = mistakes.length - correctedCount;
    setRemainingMistakes(remaining);

    if (remaining === 0 && correctedCount === mistakes.length) {
      setProofreadComplete(true);
    }
    
    // Show feedback alert
    if (correctedCount === 0) {
      alert("Keep looking! You haven't corrected any mistakes yet.");
    } else if (remaining > 0) {
      alert(`Good progress! You've found ${correctedCount} out of ${mistakes.length} mistakes. ${remaining} more to go!`);
    }
  };

  const showHint = () => {
    // Find mistakes that are still in the paragraph
    const userWordsArray = userParagraph.toLowerCase().match(/\b[a-z]+\b/gi) || [];
    const uncorrected = mistakes.filter(m => 
      userWordsArray.includes(m.wrong.toLowerCase())
    );
    
    if (uncorrected.length > 0) {
      const hint = uncorrected[0];
      alert(`💡 Hint: Look for the word "${hint.wrong}" in the paragraph. The correct spelling is "${hint.correct}".`);
    } else {
      alert("Great! All mistakes have been corrected. Click 'Check My Work' to verify!");
    }
  };

  const solveProofreadingChallenge = () => {
    let solved = originalParagraph;
    mistakes.forEach(mistake => {
      const regex = new RegExp(`\\b${mistake.wrong}\\b`, 'gi');
      solved = solved.replace(regex, mistake.correct);
    });
    setUserParagraph(solved);
    setRemainingMistakes(0);
    setProofreadComplete(false); // Don't show the success message
    setFoundMistakes(mistakes.map(m => m.correct));
  };

  const nextProofreadingChallenge = () => {
    setProofreadComplete(false);
    setFoundMistakes([]);
    generateProofreadingChallenge();
  };

  const speakWord = (word) => {
    if ('speechSynthesis' in window && word) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(`The word is ${word}.`);
      utterance.rate = 0.7;
      utterance.volume = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const startTest = () => {
    setHasStarted(true);
    speakWord(currentWord);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const checkSpelling = () => {
    const correct = userInput.trim().toLowerCase() === currentWord.toLowerCase();
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setCorrectWords(prev => new Set([...prev, currentWord]));
    } else {
      setIncorrectWords(prev => new Set([...prev, currentWord]));
    }

    setTimeout(nextWord, 2500);
  };

  const nextWord = () => {
    const nextIndex = currentIndex < words.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(nextIndex);
    setUserInput('');
    setShowResult(false);
    setTimeout(() => speakWord(words[nextIndex]), 500);
  };

  const handleSubmit = () => {
    if (userInput.trim() && !showResult) {
      checkSpelling();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  const resetProgress = () => {
    setCorrectWords(new Set());
    setIncorrectWords(new Set());
    setCurrentIndex(0);
    setUserInput('');
    setShowResult(false);
    setHasStarted(false);
  };

  const switchSection = (sectionId) => {
    setCurrentSection(sectionId);
    setWords(wordSets[sectionId]);
    resetProgress();
    setShowSectionManager(false);
  };

  useEffect(() => {
    if (mode === 'proofread' && !paragraph) {
      generateProofreadingChallenge();
    }
  }, [mode]);

  if (showSectionManager) {
    return (
      <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Select Section</h2>
          <button onClick={() => setShowSectionManager(false)} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-3">
          {Object.entries(wordSets).map(([sectionId, sectionWords]) => (
            <button
              key={sectionId}
              onClick={() => switchSection(sectionId)}
              className={`w-full p-3 text-left border rounded-lg transition-colors ${
                currentSection === sectionId 
                  ? 'bg-blue-50 border-blue-300 shadow-sm' 
                  : 'hover:bg-gray-50 border-gray-200'
              }`}
            >
              <div className="font-medium text-gray-800">
                3G {sectionId.replace('section', 'Section ').replace('-', '-')}
              </div>
              <div className="text-sm text-gray-500">{sectionWords.length} words</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Spelling Practice</h1>
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-gray-600">
            3G {currentSection.replace('section', 'Section ').replace('-', '-')}
          </span>
          <button 
            onClick={() => setShowSectionManager(true)} 
            className="text-blue-500 hover:text-blue-600 transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>

        <div className="flex gap-2 mb-4 justify-center">
          <button 
            onClick={() => setMode('audio')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'audio' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Audio Test
          </button>
          <button 
            onClick={() => setMode('proofread')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === 'proofread' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Proofreading
          </button>
        </div>
        
        {mode === 'audio' && (
          <div className="flex justify-center gap-4 mt-4 text-sm">
            <span className="text-green-600 flex items-center gap-1">
              <Check size={16} /> Correct: {correctWords.size}
            </span>
            <span className="text-red-600 flex items-center gap-1">
              <AlertCircle size={16} /> Need Practice: {incorrectWords.size}
            </span>
          </div>
        )}
      </div>

      {mode === 'proofread' ? (
        <>
          <div className="mb-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="text-sm font-medium text-yellow-800">
                    Find and correct <strong>{mistakes.length} spelling mistakes</strong> in this paragraph
                  </p>
                  {remainingMistakes > 0 && userParagraph !== originalParagraph && (
                    <p className="text-sm text-yellow-700 mt-2">
                      {remainingMistakes} mistake{remainingMistakes !== 1 ? 's' : ''} remaining
                    </p>
                  )}
                  {foundMistakes.length > 0 && (
                    <p className="text-sm text-green-700 mt-2">
                      ✓ Found: {foundMistakes.join(', ')}
                    </p>
                  )}
                </div>
                <button
                  onClick={readParagraphAloud}
                  className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-3 py-2 rounded-lg transition-colors text-sm font-medium whitespace-nowrap"
                  title="Listen to the paragraph read aloud with correct spelling"
                >
                  <Volume2 size={16} />
                  <span className="hidden sm:inline">Listen</span>
                </button>
              </div>
            </div>
            
            <textarea
              value={userParagraph}
              onChange={(e) => setUserParagraph(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[180px] leading-relaxed"
              placeholder="Edit the paragraph to fix spelling mistakes..."
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </div>
          
          {proofreadComplete && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <p className="text-green-800 font-medium">🎉 Excellent work! You found all the mistakes!</p>
              <p className="text-sm text-green-700 mt-1">
                Corrections: {mistakes.map(m => `${m.wrong} → ${m.correct}`).join(', ')}
              </p>
            </div>
          )}
          
          <div className="flex gap-2 mb-4">
            <button
              onClick={checkProofreading}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-colors"
            >
              Check My Work
            </button>
            {remainingMistakes > 0 && !proofreadComplete && (
              <button
                onClick={showHint}
                className="flex-1 bg-purple-500 hover:bg-purple-600 text-white py-3 px-4 rounded-lg font-medium transition-colors"
              >
                Get Hint
              </button>
            )}
            <button
              onClick={solveProofreadingChallenge}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 px-4 rounded-lg font-medium transition-colors"
            >
              Show Solution
            </button>
          </div>
          
          {proofreadComplete && (
            <button
              onClick={nextProofreadingChallenge}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-medium transition-colors"
            >
              Next Challenge
            </button>
          )}
        </>
      ) : (
        <>
          <div className="text-center mb-6">
            <div className="text-sm text-gray-500 mb-2">
              Word {currentIndex + 1} of {words.length}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
              />
            </div>
          </div>

          {!hasStarted ? (
            <div className="text-center mb-6">
              <div className="bg-gray-50 rounded-lg p-8 mb-6">
                <div className="text-6xl mb-4">🎧</div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">Ready to Start?</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Click the button to hear your first word
                </p>
                <button 
                  onClick={startTest} 
                  className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium flex items-center gap-2 mx-auto transition-colors"
                >
                  <Play size={20} />
                  Start Test
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-gray-50 rounded-lg p-6 mb-6 text-center">
                <div className="text-6xl mb-4">🎯</div>
                <button 
                  onClick={() => speakWord(currentWord)} 
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 mx-auto mb-4 transition-colors"
                >
                  <Volume2 size={20} />
                  Repeat Word
                </button>
                
                {showResult && (
                  <div className="mb-4">
                    <div className={`text-2xl font-bold mb-2 ${
                      isCorrect ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {isCorrect ? '✅ Correct!' : '❌ Try Again'}
                    </div>
                    <div className="text-gray-700">
                      <div className="mb-1">
                        You typed: <span className="font-mono bg-gray-200 px-2 py-1 rounded">
                          {userInput}
                        </span>
                      </div>
                      <div>
                        Correct spelling: <span className="font-mono bg-green-100 px-2 py-1 rounded">
                          {currentWord}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <div className="mb-4">
                  <input
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type the word you heard..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg text-center font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck="false"
                    disabled={showResult}
                  />
                </div>
                
                <button
                  onClick={handleSubmit}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    showResult
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : userInput.trim()
                        ? 'bg-green-500 hover:bg-green-600 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!userInput.trim() || showResult}
                >
                  {showResult ? 'Moving to next word...' : 'Check Spelling'}
                </button>
              </div>
            </>
          )}

          <div className="flex gap-2">
            <button 
              onClick={resetProgress} 
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>

          <div className="mt-4 text-xs text-gray-500 text-center">
            💡 Tip: Use headphones for better audio quality
          </div>
        </>
      )}
    </div>
  );
};

export default AudioSpellingTest;

