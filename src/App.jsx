import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from './pages/Homepage'
import NotFound from './pages/404'
import { useEffect, useState } from 'react';
import translations from './data/translations.js';
import { AppContext } from './context/AppContext.js';

export { AppContext };

const getInitialTheme = () => {
	const saved = localStorage.getItem("theme");
	return saved === "light" || saved === "dark" ? saved : "dark";
};

// Bahasa disimpan di localStorage. Kalau belum pernah dipilih, pakai "en".
// Sengaja tidak menebak dari navigator.language supaya tampilan default
// konsisten untuk semua pengunjung (mis. saat link dibagikan ke recruiter).
const getInitialLang = () => {
	const saved = localStorage.getItem("lang");
	return saved === "id" || saved === "en" ? saved : "en";
};

function App() {
	const [theme, setTheme] = useState(getInitialTheme);
	const [lang, setLang] = useState(getInitialLang);

	useEffect(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
		localStorage.setItem("theme", theme);
	}, [theme]);

	// Sinkronkan atribut lang di <html> supaya screen reader dan
	// mesin penerjemah tahu bahasa halaman yang sedang aktif.
	useEffect(() => {
		document.documentElement.lang = lang;
		localStorage.setItem("lang", lang);
	}, [lang]);

	const switchTheme = () => {
		setTheme(theme === "dark" ? "light" : "dark");
	};

	const switchLang = () => {
		setLang(lang === "en" ? "id" : "en");
	};

	// t() mengambil string dari kamus sesuai bahasa aktif.
	// Fallback ke bahasa Inggris kalau key tidak ada di bahasa tersebut.
	const t = (key) => {
		const dict = translations[lang] || translations.en;
		return dict[key] ?? translations.en[key] ?? key;
	};

	return (
		<AppContext.Provider value={{ theme, switchTheme, lang, switchLang, t }}>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Homepage />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</BrowserRouter>
		</AppContext.Provider>
	)
}

export default App
