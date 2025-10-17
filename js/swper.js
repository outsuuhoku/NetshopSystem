// スライド画像のパス配列
				const bgImages = [
					'./img/smartphone.jpg',
					'./img/tv.jpg',
					'./img/laptop.jpg',
					'./img/tablet.jpg',
					'./img/appliance.jpg',
					'./img/router.jpg'
				];
			
				// 要素の取得
				const swper = document.querySelector('.swper');
				const menuItems = document.querySelectorAll('.swper-text .text-item');
				const dots = document.querySelectorAll('.dots .dot');
			
				// 現在のインデックス
				let currentIndex = 0;
			
				// 左側メニューをクリックすると、スライド画像とドットのハイライトを切り替える
				menuItems.forEach((item, index) => {
					item.addEventListener('click', () => {
						switchTo(index);
					});
				});
			
				// ドットをクリックしてもスライドを切り替え可能
				dots.forEach((dot, index) => {
					dot.addEventListener('click', (e) => {
						e.preventDefault();
						switchTo(index);
					});
				});
			
				// スライド切り替え関数
				function switchTo(index) {
					currentIndex = index;
			
					// 背景画像の切り替え
					swper.style.backgroundImage = `url('${bgImages[index]}')`;
			
					// すべてのハイライトをリセット
					menuItems.forEach(item => item.classList.remove('active'));
					dots.forEach(dot => dot.classList.remove('active'));
			
					// 現在の項目にハイライトを追加
					menuItems[index].classList.add('active');
					dots[index].classList.add('active');
				}