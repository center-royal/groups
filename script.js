(function () {
	// Preloader logic
	const preloader = document.getElementById("preloader");
	if (preloader) {
		// Prevent scroll while loading
		document.documentElement.style.overflow = "hidden";
		document.body.style.overflow = "hidden";

		// Force minimum preloader duration ~10s then fade out
		var minDurationMs = 5000;
		var startTs = Date.now();
		function finishPreloader() {
			var elapsed = Date.now() - startTs;
			var remaining = Math.max(0, minDurationMs - elapsed);
			setTimeout(function () {
				preloader.style.opacity = "0";
				preloader.style.pointerEvents = "none";
				document.documentElement.style.overflow = "";
				document.body.style.overflow = "";
				setTimeout(function(){ if (preloader && preloader.parentNode) preloader.parentNode.removeChild(preloader); }, 300);
			}, remaining);
		}

		window.addEventListener("load", finishPreloader);
		// In case load fires instantly, we still ensure the 10s duration via remaining delay above
	}

	const yearSpan = document.getElementById("year");
	if (yearSpan) {
		yearSpan.textContent = new Date().getFullYear().toString();
	}

	const joinMap = {
		y1: "https://chat.whatsapp.com/KQxQmi2u0pt0EkXF8HxzJg?mode=ems_copy_t", // ضع رابط الجروب للفرقة الأولى
		y2: "https://chat.whatsapp.com/G6ouYfJrczs14Oje222SQD?mode=ems_copy_t", // ضع رابط الجروب للفرقة الثانية
		y3: "https://chat.whatsapp.com/F9vgAB1lqCq8ItYk53n7bV?mode=ems_copy_t", // ضع رابط الجروب للفرقة الثالثة
		y4: "#", // ضع رابط الجروب للفرقة الرابعة
	};

	function handleJoinClick(event) {
		const target = event.target;
		if (!(target instanceof HTMLElement)) return;
		const key = target.getAttribute("data-join");
		if (!key) return;
		const url = joinMap[key];
		if (!url || url === "#") {
			alert("سيتم إضافة رابط الجروب قريبًا. تابعنا من فضلك.");
			return;
		}

		// Show redirect overlay before opening
		const overlay = document.getElementById('redirect-overlay');
		const nameSpan = document.getElementById('redirect-name');
		const btnNow = document.getElementById('redirect-now');
		const btnCancel = document.getElementById('redirect-cancel');
		const fill = document.querySelector('.redirect-fill');
		if (!overlay || !btnNow || !btnCancel || !fill) { window.open(url, '_blank', 'noopener'); return; }
		if (nameSpan) { nameSpan.textContent = key ? ` — (${key.toUpperCase()})` : ''; }
		overlay.hidden = false;
		overlay.setAttribute('aria-hidden', 'false');

		let opened = false;
		const openNow = () => {
			if (opened) return; opened = true;
			window.open(url, '_blank', 'noopener');
			overlay.hidden = true;
			overlay.setAttribute('aria-hidden', 'true');
		};
		btnNow.onclick = openNow;
		btnCancel.onclick = function(){ overlay.hidden = true; overlay.setAttribute('aria-hidden','true'); };
		setTimeout(openNow, 5000);
	}

	document.addEventListener("click", function (e) {
		const target = e.target;
		if (target && target instanceof HTMLElement && target.matches("[data-join]")) {
			handleJoinClick(e);
		}
	});

	// Scroll reveal with IntersectionObserver (respects reduced motion)
	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!prefersReduced && 'IntersectionObserver' in window) {
		const revealEls = Array.from(document.querySelectorAll('.reveal'));
		if (revealEls.length) {
			const observer = new IntersectionObserver((entries, obs) => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						obs.unobserve(entry.target);
					}
				});
			}, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

			revealEls.forEach(el => observer.observe(el));
		}
	} else {
		// If reduced motion preferred, show all directly
		document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
	}
})();


