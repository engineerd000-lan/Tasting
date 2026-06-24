(function() {
    const pageCover = document.getElementById('pageCover');
    const pageCategories = document.getElementById('pageCategories');
    const menuList = document.getElementById('menuList');
    const footerMenu = document.getElementById('footerMenu');
    const toggleBtn = document.getElementById('menuToggleBtn');
    const backToCoverBtn = document.getElementById('backToCoverBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');

    const dynamicCategoryTitle = document.getElementById('dynamicCategoryTitle');
    const dynamicMenuItems = document.getElementById('dynamicMenuItems');

    // ========== MENU DATA (Unchanged) ==========
    const menuData = {
        'tandoori': { title: '🔥 Tandoori / Kabab / Tikka', items: [ { name: 'Tandoori Chicken (Half)', price: '₹250' }, { name: 'Tandoori Chicken (Full)', price: '₹450' }, { name: 'Chicken Tikka (6 Pcs)', price: '₹280' }, { name: 'Mutton Seekh Kabab (6 Pcs)', price: '₹320' }, { name: 'Paneer Tikka (6 Pcs)', price: '₹260' }, { name: 'Fish Tikka', price: '₹350' } ] },
        'chicken': { title: '🐔 Chicken Dishes', items: [ { name: 'Chicken Masala', price: '₹200' }, { name: 'Chicken Curry', price: '₹180' }, { name: 'Chicken Handi', price: '₹250' }, { name: 'Chicken Kadai', price: '₹240' }, { name: 'Butter Chicken', price: '₹280' }, { name: 'Chicken Kolhapuri', price: '₹260' } ] },
        'mutton': { title: '🍖 Mutton Dishes', items: [ { name: 'Mutton Makanwala Boneless', price: '₹260' }, { name: 'Mutton Sunrise Special', price: '₹320' }, { name: 'Mutton Kadai', price: '₹310' }, { name: 'Mutton Handi', price: '₹250' }, { name: 'Mutton Dahiwala', price: '₹250' }, { name: 'Mutton Punjabi', price: '₹250' }, { name: 'Mutton Afghan Boneless', price: '₹300' }, { name: 'Mutton Kabuli', price: '₹260' }, { name: 'Mutton Do Piyaza', price: '₹270' }, { name: 'Dal Gosht', price: '₹200' }, { name: 'Mutton Kolhapuri', price: '₹280' }, { name: 'Mutton Hyderabadi', price: '₹330' } ] },
        'vegetables': { title: '🥦 Vegetables', items: [ { name: 'Veg. Handi', price: '₹180' }, { name: 'Veg. Kadai', price: '₹170' }, { name: 'Veg. Kolhapuri', price: '₹190' }, { name: 'Veg. Masala', price: '₹160' }, { name: 'Veg. Hyderabadi', price: '₹200' } ] },
        'paneer': { title: '🧀 Paneer Dishes', items: [ { name: 'Paneer Butter Masala', price: '₹220' }, { name: 'Paneer Kadai', price: '₹210' }, { name: 'Paneer Handi', price: '₹230' }, { name: 'Paneer Kolhapuri', price: '₹240' }, { name: 'Paneer Chilly', price: '₹250' } ] },
        'brain': { title: '🧠 Brain Dishes', items: [ { name: 'Brain Masala', price: '₹250' }, { name: 'Brain Fry in Egg', price: '₹220' }, { name: 'Brain Plain Fry', price: '₹180' }, { name: 'Brain Bhurji', price: '₹220' } ] },
        'egg': { title: '🥚 Egg Dishes', items: [ { name: 'Egg Omlate (Double)', price: '₹60' }, { name: 'Egg Half Fry (Double)', price: '₹70' }, { name: 'Egg Bhurji', price: '₹75' }, { name: 'Egg Masala (2 Pcs)', price: '₹130' }, { name: 'Egg Masala Fry (2 Pcs)', price: '₹150' }, { name: 'Boiled Egg', price: '₹20' } ] },
        'prawns': { title: '🦐 Prawns Dishes', items: [ { name: 'Prawns Masala Fry', price: '₹280' }, { name: 'Prawns Plain Fry', price: '₹320' }, { name: 'Prawns Koliwada', price: '₹320' }, { name: 'Prawns Handi', price: '₹300' }, { name: 'Prawns Kadai', price: '₹320' } ] },
        'biryani': { title: '🍛 Biryani / Pulao / Rice', items: [ { name: 'Chi. Biryani', price: '₹160' }, { name: 'Mutton Biryani', price: '₹200' }, { name: 'Prawns Biryani', price: '₹250' }, { name: 'Egg Biryani (2 Pcs)', price: '₹180' }, { name: 'Veg. Biryani', price: '₹160' }, { name: 'Chi. Pulao', price: '₹200' }, { name: 'Mutton Pulao', price: '₹250' }, { name: 'Dal Khichdi', price: '₹150' } ] },
        'roti': { title: '🫓 Roti / Naan / Paratha', items: [ { name: 'Chapati', price: '₹12 / 23' }, { name: 'Paratha', price: '₹30' }, { name: 'Butter Paratha', price: '₹45 / 56' }, { name: 'Tandoori Roti', price: '₹15' }, { name: 'Tandoori Butter Naan', price: '₹45' }, { name: 'Garlic Naan', price: '₹60' }, { name: 'Alu Paratha', price: '₹85' }, { name: 'Wheat Roti', price: '₹15' } ] },
        'kabsa': { title: '🍚 Chi. Kabsa Rice', items: [ { name: 'Chi. Tandoori Kabsa (Half)', price: '₹600' }, { name: 'Chi. Tandoori Kabsa (Full)', price: '₹1100' }, { name: 'Chi. Malesiyan Kabsa (Half)', price: '₹700' }, { name: 'Chi. Malesiyan Kabsa (Full)', price: '₹1300' }, { name: 'Chi. Crispy Kabsa (Half)', price: '₹600' }, { name: 'Chi. Crispy Kabsa (Full)', price: '₹1100' } ] },
        'tea': { title: '☕ Tea / Coffee / Milk', items: [ { name: 'Tea', price: '₹25' }, { name: 'Spl. Tea', price: '₹40' }, { name: 'Nes Coffee', price: '₹45' }, { name: 'Hot Milk', price: '₹45' }, { name: 'Lemon Tea', price: '₹20' } ] },
        'soup': { title: '🍜 Chinese Soup', items: [ { name: 'Chi. Sweet Corn Soup', price: '₹160 / 150' }, { name: 'Chi. Manchow Soup', price: '₹150' }, { name: 'Chi. Hot & Sour Soup', price: '₹140 / 150' }, { name: 'Chi. Noodles Soup', price: '₹130' }, { name: 'Chi. Clear Soup', price: '₹120' }, { name: 'Mutton Clear Soup', price: '₹160' } ] },
        'starter': { title: '🍗 Chinese Starters', items: [ { name: 'Chi. Lollypop (8 Pcs)', price: '₹260' }, { name: 'Chi. Lollypop (4 Pcs)', price: '₹160' }, { name: 'Chi. Lollypop Masala Dry', price: '₹320' }, { name: 'Chi. Crispy', price: '₹280 / 290' }, { name: 'Chi. Dragon', price: '₹280' }, { name: 'Chi. 65 Dry', price: '₹260' }, { name: 'Veg. Crispy', price: '₹260' }, { name: 'Prawns Crispy', price: '₹320' }, { name: 'Paneer Crispy', price: '₹280' } ] },
        'friedrice': { title: '🍚 Fried Rice', items: [ { name: 'Chi. Fried Rice', price: '₹160' }, { name: 'Egg Fried Rice', price: '₹150' }, { name: 'Veg. Fried Rice', price: '₹140' }, { name: 'Prawns Fried Rice', price: '₹200' }, { name: 'Mutton Fried Rice', price: '₹220' } ] },
        'ricegravy': { title: '🍲 Rice with Gravy', items: [ { name: 'Chi. Korma Per Kg.', price: '₹1300' }, { name: 'Dal Gosht Per Kg.', price: '₹1500' }, { name: 'Kheema Per Kg.', price: '₹1000' }, { name: 'Butter Chi. Per Kg.', price: '₹1700' }, { name: 'Jeera Rice Per Kg.', price: '₹700' }, { name: 'Plain Rice Per Kg.', price: '₹400' } ] },
        'noodles': { title: '🥢 Noodles & Chopsuey', items: [ { name: 'Chi. Hakka Noodles', price: '₹180' }, { name: 'Chi. Schezwan Hakka Noodles', price: '₹200' }, { name: 'Egg Hakka Noodles', price: '₹180' }, { name: 'Veg. Hakka Noodles', price: '₹170' }, { name: 'Prawns Hakka Noodles', price: '₹250' }, { name: 'Chi. American Chopsuey Sweet', price: '₹300' }, { name: 'Veg. American Chopsuey Sweet', price: '₹280' } ] },
        'chigravy': { title: '🍛 Chi. Dishes Gravy', items: [ { name: 'Chi. Lollypop Gravy (8 Pcs)', price: '₹330' }, { name: 'Chi. Lollypop Gravy (4 Pcs)', price: '₹220' }, { name: 'Chi. Chilly Gravy', price: '₹250' }, { name: 'Chi. Manchurian Gravy', price: '₹240' }, { name: 'Chi. Schezwan Gravy', price: '₹240' }, { name: 'Chi. 65 Gravy', price: '₹280' }, { name: 'Chi. Ginger / Garlic Gravy', price: '₹320' } ] },
        'prawnsgravy': { title: '🦐 Prawns Dishes Curry / Gravy', items: [ { name: 'Prawns Chilly', price: '₹300' }, { name: 'Prawns Manchurian', price: '₹300' }, { name: 'Prawns Schezwan', price: '₹320' }, { name: 'Prawns 65', price: '₹350' }, { name: 'Prawns Garlic / Ginger', price: '₹350' } ] },
        'veggravy': { title: '🥬 Veg. Gravy', items: [ { name: 'Veg. Chilly Manchurian', price: '₹190' }, { name: 'Veg. Schezwan', price: '₹200' }, { name: 'Veg. 65', price: '₹250' }, { name: 'Paneer Chilly / Manchurian', price: '₹300' }, { name: 'Paneer Schezwan', price: '₹300' }, { name: 'Paneer 65', price: '₹300' }, { name: 'Mushroom Chilly Manchurian', price: '₹220' }, { name: 'Mushroom 65', price: '₹250' } ] },
        'snacks': { title: '🍿 Snacks', items: [ { name: 'Papad (Fry)', price: '₹25' }, { name: 'Papad (Roasted)', price: '₹25' }, { name: 'Masala Papad', price: '₹60' }, { name: 'Curd', price: '₹35 / 30' }, { name: 'Butter Milk', price: '₹20 / 15' }, { name: 'Lassi (Sweet)', price: '₹25 / 20' } ] },
        'sandwich': { title: '🥪 Sandwich', items: [ { name: 'Toast Butter', price: '₹80' }, { name: 'Bread Butter', price: '₹30' }, { name: 'Bun Butter', price: '₹30' }, { name: 'Bun Jam Butter', price: '₹40' }, { name: 'Bread Butter Jam', price: '₹40' } ] },
        'pizza': { title: '🍕 Pizza', items: [ { name: 'Chi. Pizza (6")', price: '₹150' }, { name: 'Chi. Pizza (8")', price: '₹180' }, { name: 'Chi. Tandoori Pizza (6")', price: '₹170' }, { name: 'Chi. Tandoori Pizza (8")', price: '₹200' }, { name: 'Chi. Peri Peri Pizza (6")', price: '₹190' }, { name: 'Chi. Peri Peri Pizza (8")', price: '₹220' }, { name: 'Chi. BBQ Pizza (6")', price: '₹190' }, { name: 'Chi. BBQ Pizza (8")', price: '₹210' } ] },
        'burger': { title: '🍔 Burger', items: [ { name: 'Veg. Mayo Burger', price: '₹50' }, { name: 'Veg. Cheese Mayo Burger', price: '₹60' }, { name: 'Veg. Tandoori Mayo Burger', price: '₹70' }, { name: 'Chi. Burger', price: '₹100' }, { name: 'Chi. Cheese Burger', price: '₹120' }, { name: 'Chi. Zinger Burger', price: '₹100' }, { name: 'Chi. Cheese Zinger Burger', price: '₹130' } ] },
        'fries': { title: '🍟 French Fries', items: [ { name: 'Plain French Fries (Small)', price: '₹60' }, { name: 'Plain French Fries (Large)', price: '₹100' }, { name: 'Peri Peri French Fries (Small)', price: '₹70' }, { name: 'Peri Peri French Fries (Large)', price: '₹130' }, { name: 'Cheesy Mayo Fries (Small)', price: '₹90' }, { name: 'Cheesy Mayo Fries (Large)', price: '₹110' }, { name: 'BBQ Cheese Fries (Small)', price: '₹110' }, { name: 'BBQ Cheese Fries (Large)', price: '₹100' } ] },
        'dessert': { title: '🍰 Dessert', items: [ { name: 'Caramel Custard', price: '₹35' }, { name: 'Gulab Jamun (2 Pcs)', price: '₹40' }, { name: 'Ice Cream (Vanilla / Chocolate)', price: '₹50' } ] },
        'sunrise': { title: '⭐ Sunrise Caterers (Bulk / Party)', items: [ { name: 'Chi. Biryani (Par Paili)', price: '₹2800' }, { name: 'Chi. Biryani Per Kg', price: '₹1200' }, { name: 'Mutton Biryani (Par Paili)', price: '₹4000' }, { name: 'Mutton Biryani Per Kg', price: '₹2200' }, { name: 'Chi. Tikka Biryani Per Kg', price: '₹2000' }, { name: 'Mutton Pulao Per Kg', price: '₹2200' }, { name: 'Chi. Pulao Per Kg', price: '₹1500' }, { name: 'Veg. Biryani Per Kg', price: '₹1200' }, { name: 'Dal Gosht Per Kg', price: '₹1500' }, { name: 'Kheema Per Kg', price: '₹1000' }, { name: 'Butter Chi. Per Kg', price: '₹1700' } ] }
    };

    // ========== NAVIGATION FUNCTIONS ==========

    // Pushes a state to browser history to enable Back button support
    function pushState(state) {
        if (window.history && window.history.pushState) {
            const url = window.location.href.split('#')[0] + '#' + state;
            window.history.pushState({ page: state }, '', url);
        }
    }

    function showCover() {
        pageCover.style.display = 'flex';
        pageCategories.classList.remove('visible');
        menuList.classList.remove('visible');
        footerMenu.classList.remove('footer-hidden');
    }

    function showCategories() {
        pageCover.style.display = 'none';
        pageCategories.classList.add('visible');
        menuList.classList.remove('visible');
        footerMenu.classList.add('footer-hidden');
        // Add to history
        pushState('categories');
    }

    function showDishList(categoryKey) {
        const data = menuData[categoryKey];
        if (!data) return;
        dynamicCategoryTitle.textContent = data.title;
        let html = '';
        data.items.forEach(item => {
            html += `<div class="menu-item"><span class="item-name">${item.name}</span><span class="item-price">${item.price}</span></div>`;
        });
        dynamicMenuItems.innerHTML = html;
        pageCover.style.display = 'none';
        pageCategories.classList.remove('visible');
        menuList.classList.add('visible');
        footerMenu.classList.add('footer-hidden');
        // Add to history
        pushState(categoryKey);
    }

    // ========== EVENT LISTENERS ==========

    toggleBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (menuList.classList.contains('visible')) {
            menuList.classList.remove('visible');
            showCategories();
        } else if (pageCategories.classList.contains('visible')) {
            showCover();
        } else {
            showCategories();
        }
    });

    backToCoverBtn.addEventListener('click', function() { showCover(); });
    closeMenuBtn.addEventListener('click', function() { menuList.classList.remove('visible'); showCategories(); });

    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            if (category && menuData[category]) {
                showDishList(category);
            } else {
                dynamicCategoryTitle.textContent = this.textContent.trim();
                dynamicMenuItems.innerHTML = `<div style="padding: 16px; text-align: center; color: #7b6a54;">🖼️ Dishes for "${this.textContent.trim()}" coming soon.<br><small>Replace with your image and items.</small></div>`;
                pageCover.style.display = 'none';
                pageCategories.classList.remove('visible');
                menuList.classList.add('visible');
                footerMenu.classList.add('footer-hidden');
                pushState(category);
            }
        });
    });

    // ========== HANDLE PHONE BACK BUTTON (popstate) ==========
    window.addEventListener('popstate', function(event) {
        // If there is no state, go to cover
        if (!event.state) {
            showCover();
            return;
        }

        const currentPage = event.state.page;

        if (currentPage === 'categories') {
            showCategories();
        } else if (menuData[currentPage]) {
            // If it's a dish category, reload the dishes
            showDishList(currentPage);
        } else {
            // Fallback to cover
            showCover();
        }
    });

    // ========== INIT: show cover ==========
    showCover();
})();