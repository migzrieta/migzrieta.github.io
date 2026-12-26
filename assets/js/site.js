document.documentElement.classList.add('js');

// Step-by-step images
document.querySelectorAll('[data-process]').forEach(function (box) {
	var images = box.querySelectorAll('.stage img');
	var buttons = box.querySelectorAll('.steps button');
	buttons.forEach(function (button, chosen) {
		button.addEventListener('click', function () {
			images.forEach(function (img, i) { img.classList.toggle('on', i === chosen); });
			buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', i === chosen); });
		});
	});
});

// Full-size viewer
(function () {
	var viewer = document.querySelector('.viewer');
	if (!viewer.showModal) return; // older browsers just open the image
	var tiles = Array.from(document.querySelectorAll('.tile'));
	var picture = viewer.querySelector('img');
	var title = viewer.querySelector('p');
	var now = 0, startX = null;

	function show(i) {
		now = (i + tiles.length) % tiles.length;
		var name = tiles[now].querySelector('.caption').textContent;
		picture.src = tiles[now].href;
		picture.alt = name;
		title.textContent = name;
	}
	tiles.forEach(function (tile, i) {
		tile.addEventListener('click', function (e) {
			if (e.ctrlKey || e.metaKey || e.shiftKey) return;
			e.preventDefault();
			show(i);
			viewer.showModal();
			document.body.style.overflow = 'hidden';
		});
	});
	viewer.addEventListener('close', function () {
		document.body.style.overflow = '';
		tiles[now].focus();
	});
	viewer.addEventListener('click', function (e) {
		if (e.target.dataset.go) show(now + Number(e.target.dataset.go));
		if ('close' in e.target.dataset) viewer.close();
	});
	viewer.addEventListener('keydown', function (e) {
		if (e.key === 'ArrowRight') show(now + 1);
		if (e.key === 'ArrowLeft') show(now - 1);
	});
	viewer.addEventListener('touchstart', function (e) {
		startX = e.touches.length === 1 ? e.touches[0].clientX : null;
	}, { passive: true });
	viewer.addEventListener('touchend', function (e) {
		if (startX === null) return;
		var moved = e.changedTouches[0].clientX - startX;
		if (Math.abs(moved) > 50) show(now + (moved < 0 ? 1 : -1));
		startX = null;
	});
})();
