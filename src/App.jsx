import React, { useState, useEffect } from 'react';

// --- DATA: 15 Questions ---
const allQuestions = [
    // TRẠM 1: TỪ VÀ CÂU
    {
        sectionTitle: "Trạm 1: Thế giới Từ và Câu",
        sectionIcon: "🎈",
        themeColor: "bg-pink-100",
        textColor: "text-pink-600",
        barColor: "bg-pink-400",
        q: "Dấu gạch ngang ( - ) thường đứng ở vị trí nào và có tác dụng gì?",
        options: ["Đứng cuối câu để kết thúc câu", "Đứng ở đầu câu để đánh dấu bắt đầu lời nói trực tiếp", "Đứng giữa câu để ngắt nhịp"],
        answer: 1,
        hint: "Dấu này là một nét ngang nằm ngay đầu dòng để nhân vật bắt đầu nói chuyện đấy!"
    },
    {
        sectionTitle: "Trạm 1: Thế giới Từ và Câu",
        sectionIcon: "🎈",
        themeColor: "bg-pink-100",
        textColor: "text-pink-600",
        barColor: "bg-pink-400",
        q: "Để đánh dấu phần trích dẫn trực tiếp lời của người khác, Anna dùng dấu gì?",
        options: ["Dấu chấm hỏi", "Dấu gạch ngang", "Dấu ngoặc kép ( \" \" )"],
        answer: 2,
        hint: "Dấu này thường đứng đằng sau dấu hai chấm để nhốt lời nói lại!"
    },
    {
        sectionTitle: "Trạm 1: Thế giới Từ và Câu",
        sectionIcon: "🎈",
        themeColor: "bg-pink-100",
        textColor: "text-pink-600",
        barColor: "bg-pink-400",
        q: "Dấu hai chấm ( : ) có tác dụng gì nhỉ?",
        options: ["Báo hiệu phần liệt kê, giải thích", "Báo hiệu câu hỏi", "Đánh dấu cảm xúc"],
        answer: 0,
        hint: "Khi con muốn kể ra nhiều thứ (như: táo, cam, chuối), con sẽ dùng dấu này."
    },
    {
        sectionTitle: "Trạm 1: Thế giới Từ và Câu",
        sectionIcon: "🎈",
        themeColor: "bg-pink-100",
        textColor: "text-pink-600",
        barColor: "bg-pink-400",
        q: "Câu 'Ôi, Vịnh Hạ Long đẹp quá!' thuộc kiểu câu gì?",
        options: ["Câu kể", "Câu cảm", "Câu khiến"],
        answer: 1,
        hint: "Câu này bộc lộ cảm xúc ngạc nhiên, khen ngợi và kết thúc bằng dấu chấm than."
    },
    {
        sectionTitle: "Trạm 1: Thế giới Từ và Câu",
        sectionIcon: "🎈",
        themeColor: "bg-pink-100",
        textColor: "text-pink-600",
        barColor: "bg-pink-400",
        q: "Từ nào dưới đây là từ chỉ ĐẶC ĐIỂM của sự vật?",
        options: ["Xanh biếc, lấp lánh, lộng lẫy", "Đánh cá, trò chuyện, bơi lội", "Ông Đùng, biển cả, hòn đảo"],
        answer: 0,
        hint: "Từ chỉ đặc điểm dùng để nói về màu sắc, hình dáng, tính chất của sự vật."
    },
    
    // TRẠM 2: ÔNG ĐÙNG BÀ ĐÙNG
    {
        sectionTitle: "Trạm 2: Sự tích Ông Đùng, Bà Đùng",
        sectionIcon: "🌿",
        themeColor: "bg-green-100",
        textColor: "text-green-600",
        barColor: "bg-green-400",
        q: "Trong câu chuyện, ngoại hình của ông bà Đùng như thế nào?",
        options: ["Nhỏ bé như chú lùn", "Cao lớn hơn người thường năm lần", "Có đôi cánh thiên thần"],
        answer: 1,
        hint: "Họ là những người khổng lồ đó nha!"
    },
    {
        sectionTitle: "Trạm 2: Sự tích Ông Đùng, Bà Đùng",
        sectionIcon: "🌿",
        themeColor: "bg-green-100",
        textColor: "text-green-600",
        barColor: "bg-green-400",
        q: "Khi thấy đất cao thấp lồi lõm, ngập nước, ông bà Đùng đã có hành động gì?",
        options: ["Làm việc ngày đêm không mệt mỏi để giúp đỡ mọi người", "Bay đi tìm vùng đất mới", "Ngủ một giấc thật dài"],
        answer: 0,
        hint: "Họ rất tốt bụng, thông minh và luôn biết giúp đỡ mọi người."
    },
    {
        sectionTitle: "Trạm 2: Sự tích Ông Đùng, Bà Đùng",
        sectionIcon: "🌿",
        themeColor: "bg-green-100",
        textColor: "text-green-600",
        barColor: "bg-green-400",
        q: "Nhờ sự kiên trì đào đất, khơi thông dòng chảy, kết quả ông bà Đùng đã tạo ra điều gì?",
        options: ["Tạo ra Vịnh Hạ Long", "Tạo ra một ngọn núi lửa", "Tạo ra con sông Đà ngày nay"],
        answer: 2,
        hint: "Bà hì hụi, ông lom khom... tạo ra một con sông rất nổi tiếng ở miền Bắc."
    },

    // TRẠM 3: VỊNH HẠ LONG
    {
        sectionTitle: "Trạm 3: Khám phá Vịnh Hạ Long",
        sectionIcon: "🌊",
        themeColor: "bg-blue-100",
        textColor: "text-blue-600",
        barColor: "bg-blue-400",
        q: "Khi viết Mở đoạn văn miêu tả Vịnh Hạ Long, con cần giới thiệu điều gì?",
        options: ["Giới thiệu cảnh Vịnh Hạ Long ở đâu, đến đó khi nào, cùng ai", "Kể lại một câu chuyện thần thoại", "Tả chi tiết hình dáng các hòn đảo"],
        answer: 0,
        hint: "Phải cho mọi người biết mình định kể về cảnh đẹp ở đâu trước đã chứ!"
    },
    {
        sectionTitle: "Trạm 3: Khám phá Vịnh Hạ Long",
        sectionIcon: "🌊",
        themeColor: "bg-blue-100",
        textColor: "text-blue-600",
        barColor: "bg-blue-400",
        q: "Tả bao quát Vịnh Hạ Long, cảnh vật nơi đây có màu sắc chủ đạo là gì?",
        options: ["Bầu trời rực đỏ, rừng cây xám xịt", "Bầu trời mây đen, rừng cây úa vàng", "Bầu trời xanh biếc, rừng cây xanh mướt, biển xanh thẳm"],
        answer: 2,
        hint: "Vịnh Hạ Long giống như một bức tranh thiên nhiên khổng lồ tràn ngập sức sống."
    },
    {
        sectionTitle: "Trạm 3: Khám phá Vịnh Hạ Long",
        sectionIcon: "🌊",
        themeColor: "bg-blue-100",
        textColor: "text-blue-600",
        barColor: "bg-blue-400",
        q: "Mặt biển Vịnh Hạ Long lúc có ánh nắng chiếu xuống được tả đẹp như thế nào?",
        options: ["Đen ngòm, đáng sợ", "Lấp lánh như được phủ lên một tấm thảm pha lê óng ánh", "Sóng cuồn cuộn dữ dội"],
        answer: 1,
        hint: "Ánh sáng phản chiếu trên mặt nước tạo ra vẻ đẹp lấp lánh rất lộng lẫy."
    },
    {
        sectionTitle: "Trạm 3: Khám phá Vịnh Hạ Long",
        sectionIcon: "🌊",
        themeColor: "bg-blue-100",
        textColor: "text-blue-600",
        barColor: "bg-blue-400",
        q: "Hòn đảo nào ở Vịnh Hạ Long có hình dáng giống như hai khối đá chụm vào nhau?",
        options: ["Đảo Mắt Rồng", "Hòn Đỉnh Hương", "Hòn Trống Mái"],
        answer: 2,
        hint: "Hình dáng của hòn đảo này trông giống như một đôi gà trống mái."
    },
    {
        sectionTitle: "Trạm 3: Khám phá Vịnh Hạ Long",
        sectionIcon: "🌊",
        themeColor: "bg-blue-100",
        textColor: "text-blue-600",
        barColor: "bg-blue-400",
        q: "Hang động nào nổi tiếng với thạch nhũ rủ xuống như rèm pha lê, lộng lẫy như cung điện tráng lệ?",
        options: ["Hang Sửng Sốt", "Động Thiên Cung", "Hang Đầu Gỗ"],
        answer: 1,
        hint: "Cái tên hang động mang ý nghĩa là 'Cung điện nhà trời'."
    },
    {
        sectionTitle: "Trạm 3: Khám phá Vịnh Hạ Long",
        sectionIcon: "🌊",
        themeColor: "bg-blue-100",
        textColor: "text-blue-600",
        barColor: "bg-blue-400",
        q: "Để bức tranh Vịnh Hạ Long thêm sinh động, ta nên miêu tả thêm điều gì?",
        options: ["Tả một bộ phim hoạt hình", "Kể về các tòa nhà ở đất liền", "Hoạt động của con người (ngư dân đánh cá, du khách tham quan, thuyền nhộn nhịp)"],
        answer: 2,
        hint: "Cảnh đẹp sẽ có hồn hơn nếu có bóng dáng con người hoạt động trong đó."
    },
    {
        sectionTitle: "Trạm 3: Khám phá Vịnh Hạ Long",
        sectionIcon: "🌊",
        themeColor: "bg-blue-100",
        textColor: "text-blue-600",
        barColor: "bg-blue-400",
        q: "Ở phần Kết đoạn của một bài văn miêu tả, Anna sẽ viết gì nhỉ?",
        options: ["Nêu lên tình cảm, cảm xúc (yêu quý, say mê) và mong muốn của mình với cảnh đẹp", "Kể tiếp một câu chuyện cổ tích", "Giới thiệu thêm về một người bạn"],
        answer: 0,
        hint: "Chốt lại bài viết luôn là những cảm xúc chân thành nhất của con."
    }
];

// --- SOUND MANAGER ---
let audioCtx = null;

const initAudio = () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
};

const playTone = (frequency, type, duration, vol = 0.1) => {
    if (!audioCtx) return;
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
};

const soundManager = {
    correct: () => {
        initAudio();
        playTone(523.25, 'sine', 0.1); // C5
        setTimeout(() => playTone(659.25, 'sine', 0.2), 100); // E5
    },
    wrong: () => {
        initAudio();
        playTone(150, 'sawtooth', 0.3); // Low buzz
    },
    win: () => {
        initAudio();
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99]; 
        notes.forEach((freq, i) => {
            setTimeout(() => playTone(freq, 'square', 0.2), i * 150);
        });
    }
};

// --- COMPONENTS ---

const Confetti = () => {
    const colors = ['#ff718d', '#fdff6a', '#71ff8d', '#718dff', '#ff71d4'];
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {[...Array(60)].map((_, i) => (
                <div 
                    key={i} 
                    className="confetti rounded-full"
                    style={{
                        left: `${Math.random() * 100}vw`,
                        backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                        animationDuration: `${Math.random() * 3 + 2}s`,
                        animationDelay: `${Math.random() * 2}s`
                    }}
                />
            ))}
        </div>
    );
};

export default function App() {
    const [screen, setScreen] = useState('welcome'); // welcome, playing, reward
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);

    const startPlaying = () => {
        initAudio();
        setCurrentQIndex(0);
        setScreen('playing');
    };

    const handleAnswer = (index) => {
        if (selectedAnswer !== null) return; 

        setSelectedAnswer(index);
        const correct = index === allQuestions[currentQIndex].answer;
        setIsCorrect(correct);

        if (correct) {
            soundManager.correct();
            setTimeout(() => {
                nextQuestion();
            }, 1500);
        } else {
            soundManager.wrong();
            setTimeout(() => {
                setSelectedAnswer(null);
                setIsCorrect(null);
            }, 1800);
        }
    };

    const nextQuestion = () => {
        setSelectedAnswer(null);
        setIsCorrect(null);
        if (currentQIndex < allQuestions.length - 1) {
            setCurrentQIndex(prev => prev + 1);
        } else {
            soundManager.win();
            setScreen('reward');
        }
    };

    // --- SCREENS ---

    if (screen === 'welcome') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden bg-white/40 backdrop-blur-sm">
                <div className="absolute top-10 left-4 sm:left-10 text-3xl sm:text-4xl animate-bounce">🎈</div>
                <div className="absolute top-20 right-6 sm:right-20 text-3xl sm:text-4xl animate-pulse">✨</div>
                <div className="absolute bottom-10 left-6 sm:bottom-20 sm:left-20 text-3xl sm:text-4xl animate-bounce" style={{animationDelay: '0.5s'}}>🧸</div>
                
                <div className="bg-white/95 backdrop-blur-md p-6 sm:p-12 rounded-[2rem] shadow-2xl max-w-md w-[95%] sm:w-full text-center z-10 bounce-in border-4 border-pink-200">
                    <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">👧🏻</div>
                    <h1 className="text-3xl sm:text-4xl font-black text-pink-500 mb-3 sm:mb-4 tracking-wide">Chào Anna!</h1>
                    <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8 font-semibold">
                        Mình cùng bắt đầu <span className="text-purple-600 font-bold">Chuyến phiêu lưu Tiếng Việt</span> nhé! Chỉ cần vượt qua 1 vòng thử thách này, Anna sẽ nắm vững toàn bộ kiến thức luôn!
                    </p>
                    <button 
                        onClick={startPlaying}
                        className="bg-pink-400 hover:bg-pink-500 text-white text-lg sm:text-xl font-bold py-4 px-8 sm:px-10 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95 w-full"
                    >
                        Xuất phát ngay! 🚀
                    </button>
                </div>
            </div>
        );
    }

    if (screen === 'playing') {
        const question = allQuestions[currentQIndex];
        const progress = ((currentQIndex) / allQuestions.length) * 100;

        return (
            <div className={`min-h-screen p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center transition-colors duration-1000 bg-white/40 backdrop-blur-md`}>
                <div className={`absolute inset-0 -z-10 opacity-70 transition-colors duration-1000 ${question.themeColor}`}></div>

                <div className="w-full max-w-3xl bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-2xl overflow-hidden bounce-in border-4 border-white/50">
                    {/* Header / Progress */}
                    <div className="bg-gray-50/80 p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
                        <div className={`font-black text-base sm:text-xl flex items-center gap-2 ${question.textColor}`}>
                            <span className="text-2xl">{question.sectionIcon}</span> 
                            {question.sectionTitle}
                        </div>
                        <div className="text-gray-500 font-bold text-sm sm:text-base bg-white px-3 py-1 rounded-full shadow-sm">
                            Câu {currentQIndex + 1}/{allQuestions.length}
                        </div>
                    </div>
                    
                    <div className="w-full bg-gray-200 h-3">
                        <div className={`${question.barColor} h-full transition-all duration-500 rounded-r-full`} style={{ width: `${progress}%` }}></div>
                    </div>

                    {/* Question */}
                    <div className="p-6 sm:p-8 md:p-12 text-center">
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-800 mb-8 sm:mb-10 leading-relaxed">
                            {question.q}
                        </h2>

                        {/* Options */}
                        <div className="space-y-4 sm:space-y-5">
                            {question.options.map((opt, idx) => {
                                let btnClass = "bg-white border-2 border-gray-200 text-gray-700 hover:border-pink-300 hover:bg-pink-50";
                                
                                if (selectedAnswer !== null) {
                                    if (idx === question.answer) {
                                        btnClass = "bg-green-100 border-2 border-green-500 text-green-700 bounce-in";
                                    } else if (idx === selectedAnswer && !isCorrect) {
                                        btnClass = "bg-red-100 border-2 border-red-500 text-red-700 shake";
                                    }
                                }

                                return (
                                    <button 
                                        key={idx}
                                        onClick={() => handleAnswer(idx)}
                                        className={`w-full text-left p-4 sm:p-6 rounded-2xl text-base sm:text-lg md:text-xl font-bold transition-all shadow-sm flex items-center ${btnClass}`}
                                        disabled={selectedAnswer !== null}
                                    >
                                        <span className="shrink-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 text-gray-500 mr-4 sm:mr-5 text-sm sm:text-lg border border-gray-200 shadow-inner">
                                            {['A', 'B', 'C'][idx]}
                                        </span>
                                        <span>{opt}</span>
                                    </button>
                                )
                            })}
                        </div>
                        
                        {selectedAnswer !== null && !isCorrect && (
                            <div className="mt-8 text-red-500 font-bold animate-pulse text-base sm:text-lg bg-red-50 p-4 sm:p-5 rounded-2xl border-2 border-red-200 shadow-inner">
                                ❌ Chưa chính xác rồi. Gợi ý cho Anna nè: <br/>
                                <span className="text-gray-600 font-medium text-sm sm:text-base md:text-lg mt-2 block">{question.hint}</span>
                            </div>
                        )}
                        
                        {selectedAnswer !== null && isCorrect && (
                            <div className="mt-8 text-green-600 font-black bounce-in text-xl sm:text-2xl flex items-center justify-center gap-3 bg-green-50 p-4 rounded-2xl border-2 border-green-200">
                                ✨ Chính xác! Anna giỏi quá! ✨
                            </div>
                        )}
                    </div>
                </div>
                
                <button 
                    onClick={() => setScreen('welcome')}
                    className="mt-6 sm:mt-8 text-gray-500 font-bold bg-white/90 backdrop-blur-md px-6 sm:px-8 py-2 sm:py-3 rounded-full shadow hover:text-pink-500 hover:bg-white transition-colors text-sm sm:text-base z-10"
                >
                    Dừng lại & Về trang chủ
                </button>
            </div>
        );
    }

    if (screen === 'reward') {
        return (
            <div className="min-h-screen bg-white/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
                <Confetti />
                <div className="bg-white/95 backdrop-blur-md p-8 sm:p-12 rounded-[3rem] shadow-2xl max-w-2xl w-[95%] sm:w-full text-center z-10 bounce-in border-8 border-yellow-400 relative">
                    
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-8xl animate-bounce">
                        👑
                    </div>

                    <div className="mt-12 text-7xl sm:text-8xl mb-6 sm:mb-8 flex justify-center gap-4">
                        🧚‍♀️ 🦄 🧜‍♀️
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-500 mb-4 sm:mb-6 leading-tight">
                        TUYỆT ĐỈNH ANNA!
                    </h2>
                    <p className="text-xl sm:text-2xl text-gray-700 font-bold mb-8 sm:mb-10 leading-relaxed">
                        Chúc mừng con đã hoàn thành xuất sắc toàn bộ thử thách! <br/>
                        <span className="text-pink-600">Anna chính thức trở thành Nhà Văn Nhí tài ba! 📝✨</span>
                    </p>
                    
                    <button 
                        onClick={() => setScreen('welcome')}
                        className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white text-xl sm:text-2xl font-black py-4 sm:py-5 px-8 sm:px-12 rounded-full shadow-xl transform transition hover:scale-105 w-full sm:w-auto"
                    >
                        Chơi lại từ đầu 🌟
                    </button>
                </div>
            </div>
        );
    }

    return null;
}
