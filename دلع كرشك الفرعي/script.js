// ====== MENU DATA ======
const menuData = [
  {
    id: 'shami',
    name: 'عيش شامي',
    icon: '🫓',
    items: [
      { name: 'بطاطس كاتشب مايونيز', price: 15 },
      { name: 'بطاطس تومية', price: 15 },
      { name: 'بطاطس صوص شيدر', price: 15 },
      { name: 'بطاطس 1000 جزيرة', price: 15 },
    ]
  },
  {
    id: 'souri',
    name: 'عيش سوري',
    icon: '🫓',
    note: 'اضافة موتزاريلا 10 جنيه',
    items: [
      { name: 'بطاطس سوري تومية', price: 25 },
      { name: 'بطاطس سوري صوص شيدر', price: 35 },
      { name: 'بطاطس سوري صوص 1000 جزيرة', price: 35 },
      { name: 'بطاطس سوري موتزاريلا تومية', price: 35 },
      { name: 'بطاطس سوري بسطرمة موتزاريلا', price: 45 },
      { name: 'بطاطس سوري سجق', price: 45 },
      { name: 'بطاطس سوري سوسيس', price: 45 },
      { name: 'بطاطس سوري برجر', price: 45 },
      { name: 'بطاطس سوري كبدة', price: 45 },
      { name: 'كيري بسطرمة بطاطس', price: 40 },
      { name: 'رومي بسطرمة بطاطس', price: 40 },
      { name: 'بيف رومي بطاطس', price: 35 },
      { name: 'بطاطس كاتشب', price: 25 },
      { name: 'بطاطس بيج تيستي', price: 35 },
      { name: 'بطاطس استربس ثومية', price: 45 },
      { name: 'استربس شيدر باربكيو', price: 55 },
      { name: 'كفتة بطاطس', price: 50 },
      { name: 'مرشميلو', desc: 'بطاطس - مشروم - بصل - فلفل', price: 45 },
      { name: 'مارين بطاطس', price: 25 },
      { name: 'سوري ماكس صوصات', price: 40 },
      { name: 'بطاطس مارين موتزاريلا', price: 40 },
      { name: 'بيض بطاطس', price: 35 },
      { name: 'بيض بسطرمة بطاطس', price: 40 },
      { name: 'بيض اسباني بطاطس', price: 40 },
      { name: 'بيض اباتشي بطاطس', price: 40 },
      { name: 'بيض بلوبيف بطاطس', price: 40 },
      { name: 'طعمية سوري', price: 25 },
      { name: 'طعمية سوري موتزاريلا', price: 35 },
      { name: 'جبنة مقلية شيدر بطاطس', price: 35 },
      { name: 'جبنة مقلية رومي بطاطس', price: 40 },
      { name: 'جبنة مقلية سوبريم', price: 50 },
    ]
  },
  {
    id: 'eftekasat',
    name: 'افتكاسات دلع كرشك',
    icon: '⭐',
    items: [
      { name: 'دلع', desc: 'عيش شامي (بطاطس + بسطرمة + رومي + كاتشب)', price: 20 },
      { name: 'جوليو', desc: 'عيش شامي (بطاطس + موتزاريلا + زيتون مخلل + كاتشب)', price: 20 },
      { name: 'سوبر جوليو', desc: 'عيش شامي (بطاطس + موتزاريلا + بسطرمة + زيتون مخلل + كاتشب)', price: 25 },
      { name: 'مزاجنجي', desc: 'عيش شامي (بطاطس + موتزاريلا + قطع سجق)', price: 25 },
      { name: 'F16', desc: 'عيش مارين (بيض مقلي + قطع فراخ + موتزاريلا + طماطم + فلفل)', price: 40 },
      { name: 'بابجي', desc: 'عيش مارين (بيض مقلي + قطع فراخ شيش + موتزاريلا + طماطم + فلفل)', price: 40 },
      { name: 'زيزو', desc: 'عيش مارين (بيض مقلي + قطع برجر + موتزاريلا + طماطم + فلفل)', price: 40 },
      { name: 'كيميا', desc: 'عيش مارين (بيض مقلي + لحمة مفرومة + موتزاريلا)', price: 40 },
      { name: 'اسكريم', desc: 'عيش مارين (بسطرمة + موتزاريلا + رومي + كاتشب)', price: 40 },
    ]
  },
  {
    id: 'eggs',
    name: 'سندوتشات البيض',
    icon: '🍳',
    items: [
      { name: 'بيض مقلي', price: 20 },
      { name: 'بيض بسطرمة', price: 20 },
      { name: 'بيض سجق', price: 20 },
      { name: 'بيض بلوبيف', price: 20 },
      { name: 'بيض سوسيس', price: 20 },
      { name: 'بيض اسباني', price: 20 },
      { name: 'بيض اباتشي', price: 20 },
    ]
  },
  {
    id: 'cheese',
    name: 'سندوتشات الجبن',
    icon: '🧀',
    items: [
      { name: 'رومي بسطرمة', price: 20 },
      { name: 'كازابلانكا', price: 20 },
      { name: 'رومي بيف', price: 20 },
      { name: 'كبري بسطرمة', price: 15 },
      { name: 'حلاوة قشطة', price: 20 },
      { name: 'جبنة مقلية شيدر', price: 20 },
      { name: 'جبنة مقلية رومي', price: 20 },
    ]
  },
  {
    id: 'chicken-sand',
    name: 'ساندويتشات فراخ',
    icon: '🍗',
    note: 'عيش سوري بدلاً من المارين يتم إضافة 20 ج',
    items: [
      { name: 'شيش طاووك', price: 85 },
      { name: 'شاورما فراخ', price: 85 },
      { name: 'فراخ بانيه', price: 85 },
      { name: 'فاهيتا', price: 85 },
      { name: 'زنجر', price: 85 },
      { name: 'سوبر كرانشي', price: 85 },
      { name: 'كوردن بلو', price: 85 },
      { name: 'تشيكن فرايدي', price: 85 },
      { name: 'لهاليبو', price: 90 },
      { name: 'تشيكن جريل', price: 90 },
      { name: 'تشيكن ميلانو', price: 90 },
      { name: 'تشيكن سوبريم', price: 85 },
    ]
  },
  {
    id: 'meat-sand',
    name: 'ساندويتشات اللحوم',
    icon: '🥩',
    note: 'عيش سوري بدلاً من المارين يتم إضافة 20 ج',
    items: [
      { name: 'كبدة اسكندراني', price: 70 },
      { name: 'كبدة بالردة', price: 80 },
      { name: 'كبدة ستيك', price: 65 },
      { name: 'سجق مشوي', price: 65 },
      { name: 'سجق اسكندراني', price: 70 },
      { name: 'سوسيس', price: 60 },
      { name: 'ميلانو', price: 70 },
      { name: 'كفتة', price: 60 },
      { name: 'حواوشي', price: 30 },
    ]
  },
  {
    id: 'chicken-burger',
    name: 'تشيكن برجر',
    icon: '🍔',
    items: [
      { name: 'تشيكن فراخ', desc: 'قطعة برجر محشية 150 جم + صوص 1000 جزيرة + خس + فرايز', price: 70 },
      { name: 'تشيكن فاري', desc: 'قطعة صدور 150 جم + صوابع موتزاريلا + خس', price: 120 },
      { name: 'تشيكن هالبينو', desc: 'قطعة صدور 150 جم + هالبينو + رومي مدخن + خس', price: 120 },
      { name: 'تشيكن رومي مدخن', desc: 'قطعة صدور 150 جم + رومي مدخن + خس + صوصات', price: 110 },
      { name: 'تشيكن استربس', desc: 'قطعة استربس + بيف + شيدر + باربكيو + خس + فرايز', price: 130 },
      { name: 'تشيكن موتزاريلا', desc: 'صدور كرسبي + صوابع موتزاريلا + شيدر', price: 125 },
      { name: 'برجر الهضبة', desc: 'صدور محشية موتزاريلا + بيف + رومي + زيتون + صوابع موتزاريلا + خس + ميكس صوصات + فرايز', price: 170 },
    ]
  },
  {
    id: 'beef-burger',
    name: 'برجر لحم',
    icon: '🍔',
    items: [
      { name: 'برجر كلاسيك', desc: 'قطعة برجر 150 جم + باربكيو + خس + ميكس صوصات + فرايز', price: 70 },
      { name: 'برجر موتزاريلا', desc: 'قطعة برجر 150 جم + بيف + سموكد + موتزاريلا', price: 100 },
      { name: 'برجر الكبير', desc: 'قطعة برجر 250 جم محشية + بيف + صوصات + فرايز', price: 120 },
      { name: 'برجر مارشميلو', desc: 'قطعة برجر 250 جم محشية + بصل مكرمل مع المشروم', price: 120 },
      { name: 'برجر ميكسيكانو', desc: 'قطعة برجر 150 جم محشية + كوردن + باربكيو + هالبينو + شيدر + صوص + خس + فرايز', price: 140 },
    ]
  },
  {
    id: 'smash',
    name: 'ركن السماش',
    icon: '💥',
    items: [
      { name: 'سماش كراميل', desc: 'قطعة لحم + بصل + شيدر + باربكيو + خس + ميكس صوصات', priceS: 65, priceM: 90, priceL: 110 },
      { name: 'سماش جوسي', desc: 'قطعة سماش + جزر + مشروم + شيدر + ميكس صوصات', priceS: 75, priceM: 95, priceL: 125 },
      { name: 'سماش بيف هالبينو', desc: 'قطعة سماش + بصل + مشروم + جزر + باربكيو + خس + صوصات', priceS: 75, priceM: 95, priceL: 120 },
      { name: 'فاهيتا سماش', desc: 'قطعة فراخ جريل + سماش + باربكيو + بصل + فلفل + خس + ميكس صوصات', priceS: 85, priceM: 115, priceL: 135 },
      { name: 'ميلانو سماش', desc: 'قطعة سماش + برجر + شيدر + باربكيو + موتزاريلا', priceS: 85, priceM: 115, priceL: 135 },
    ]
  },
  {
    id: 'nightmare',
    name: 'كوابيس برجر',
    icon: '👹',
    items: [
      { name: 'شلبي سلوفان', desc: '2 قطعة سماش + قطعة صدور + موتزاريلا + خس + صوصات + فرايز', price: 140 },
      { name: 'مارد وشوشني', desc: 'قطعة برجر 250 جرام محشي + استربس + رومي مدخن', price: 140 },
      { name: 'اندل بوكس', desc: 'قطعة برجر 150 جرام محشي + قطع شيش مشوي + رومي مدخن + ميكس صوصات + خس + عيش', price: 135 },
      { name: 'كورتي البعبع', desc: 'قطعة برجر + قطع شيش + صوابع موتزاريلا + بيف بيكو', price: 135 },
      { name: 'المرعبين', desc: 'قطعة برجر 150 جم + بيف + برجر محشي + رومي مدخن + ميكس صوصات + خس + فرايز', price: 140 },
      { name: 'المدلع', desc: 'قطعة برجر 250 جم + شريحة فيليه مشوي + بصل مكرمل + مشروم + رومي مدخن + موتزاريلا + ميكس صوصات + خس + فرايز', price: 170 },
    ]
  },
  {
    id: 'pasta',
    name: 'مكرونات',
    icon: '🍝',
    note: 'اضافات: بسطرمة - سوسيس - سجق - كفتة - استربس - مدور جريل... 45 ج',
    items: [
      { name: 'بشاميل لحمة', price: 70 },
      { name: 'نجرسكو', price: 120 },
      { name: 'الفريدو', price: 100 },
      { name: 'اريانا تشيكن', price: 80 },
      { name: 'بشاميل فراخ', price: 80 },
      { name: 'مكرونة بالكبدة', price: 80 },
      { name: 'مكرونة بالسجق', price: 90 },
      { name: 'مكرونة بلونيز', price: 65 },
      { name: 'ماك أند تشيز', price: 65 },
    ]
  },
  {
    id: 'rizo',
    name: 'أطباق ريزو',
    icon: '🍚',
    items: [
      { name: 'ريزو استربس', price: 80 },
      { name: 'ريزو شيش', price: 80 },
      { name: 'ريزو شاورما فراخ', price: 80 },
      { name: 'ريزو كفتة', price: 75 },
      { name: 'ريزو كبدة', price: 75 },
      { name: 'ريزو سجق', price: 70 },
      { name: 'ميكسيكانو', price: 80 },
    ]
  },
  {
    id: 'toast',
    name: 'توستات',
    icon: '🍞',
    items: [
      { name: 'توست بسطرمة', price: 70 },
      { name: 'توست جبن', price: 50 },
      { name: 'توست استربس', price: 70 },
      { name: 'توست فراخ جريل', price: 70 },
      { name: 'توست رومي مدخن', price: 60 },
      { name: 'توست دلع', price: 90 },
      { name: 'توست سلامي', price: 70 },
      { name: 'توست سوسيس', price: 65 },
    ]
  },
  {
    id: 'maria',
    name: 'ماريا',
    icon: '🥘',
    items: [
      { name: 'ماريا استربس', price: 140 },
      { name: 'ماريا كفتة', price: 140 },
      { name: 'ماريا مشكل فراخ', price: 160 },
      { name: 'ماريا مشكل لحوم', price: 160 },
    ]
  },
  {
    id: 'meals',
    name: 'وجبات دلع كرشك',
    icon: '🍱',
    items: [
      { name: 'وجبة ربع فرخة مشوية', price: 100 },
      { name: 'وجبة فراخ بانيه', desc: 'فراخ بانيه + مكرونة + فرايز + عيش', price: 120 },
      { name: 'وجبة شيش', desc: 'شيش + أرز بسمتي + سلطة + طحينة + عيش', price: 120 },
      { name: 'وجبة كفتة', desc: 'كفتة + أرز بسمتي + سلطة + طحينة + عيش', price: 120 },
      { name: 'وجبة كوردن بلو', desc: 'أصابع كوردن بلو + مكرونة + وايت صوص + صوص دلع كرشك', price: 120 },
      { name: 'وجبة استربس', desc: 'أصابع استربس + أرز بسمتي + فرايز + صوص دلع كرشك', price: 130 },
    ]
  },
  {
    id: 'single-meals',
    name: 'وجبات سنجل',
    icon: '🍛',
    items: [
      { name: 'ربع فراخ مع أرز بسمتي', desc: 'بطاطس + صوابع + سلطة', price: 110 },
      { name: 'وجبة كفتة', desc: 'أرز + سلطة + طحينة + عيش', price: 120 },
      { name: 'وجبة شيش', desc: 'أرز + سلطة + طحينة + عيش', price: 130 },
      { name: 'ربع فراخ محمرة', desc: 'أرز + خضار + شوربة + سلطات + طاجن', price: 130 },
      { name: 'ربع فراخ مشوية', desc: 'أرز + خضار + شوربة + سلطات + عيش', price: 130 },
      { name: 'وجبة ¼ فراخ + كفتة', desc: 'أرز + سلطة + طحينة', price: 140 },
      { name: 'وجبة ½ فرخة مندي', desc: 'أرز + طحينة + عيش', price: 140 },
      { name: 'وجبة استربس', desc: 'أرز + بطاطس + صوصات', price: 140 },
      { name: 'وجبة دلع كرشك', desc: 'سيخ كفتة + قطع شيش + قطعة فيليه + أرز + فرايز + بطاطس + صوصات', price: 140 },
      { name: 'طاجن لحمة خضار', desc: 'أرز + شوربة + سلطات + عيش', price: 190 },
      { name: 'كباب حلة', desc: 'أرز + شوربة + سلطة + عيش', price: 190 },
    ]
  },
  {
    id: 'trays',
    name: 'صواني',
    icon: '🥗',
    items: [
      { name: 'صنية بكار', desc: '4 صوابع كفتة + 4 سجق + 4 شيش + سمبوسة + سلطة + عيش + طحينة', price: 220 },
      { name: 'صنية فطوطة', desc: 'ربع فراخ + 4 صوابع كفتة + 4 شيش + حواوشي + سمبوسة + سلطة + عيش + طحينة', price: 300 },
      { name: 'صنية لمة رمضان', desc: 'ربع فراخ + ربع كفتة + 4 سجق + شيش + ممبار + حواوشي', price: 410 },
      { name: 'صنية وحوي يا وحوي', desc: 'فرايد تشيكن: استربس + كوردن بلو + صدور فريش + قطعة كرسبي + قطعة بانيه + صوصات + أرز + بطاطس', price: 350 },
      { name: 'صنية', desc: 'نص كفتة + ¼ شيش + ¼ سجق + ¼ محشي + أرز + سلطة', price: 400 },
    ]
  },
  {
    id: 'fries',
    name: 'فرايز',
    icon: '🍟',
    items: [
      { name: 'فرايز بهارات', price: 30 },
      { name: 'فرايز كاتشب ومايونيز', price: 40 },
      { name: 'فرايز بيج تيستي', price: 45 },
      { name: 'فرايز ديب تشيز', price: 40 },
      { name: 'فرايز صوص شيدر', price: 45 },
      { name: 'فرايز ألف جزيرة', price: 45 },
      { name: 'فرايز ميلانو', price: 75 },
      { name: 'فرايز استربس', price: 75 },
      { name: 'فرايز اسماش', price: 75 },
      { name: 'فرايز كوردن بلو', price: 80 },
      { name: 'فرايز سوبريم', price: 80 },
      { name: 'فرايز دلع كرشك', price: 80 },
    ]
  },
  {
    id: 'pastry',
    name: 'فطير حلو وحادق',
    icon: '🥐',
    items: [
      { name: 'فطير ميكس جبن', price: 30 },
      { name: 'فطيرة رومي بسطرمة', price: 30 },
      { name: 'فطيرة حلاوة قشطة', price: 30 },
      { name: 'فطيرة نوتيلا قشطة', price: 30 },
      { name: 'فطيرة مربي قشطة', price: 30 },
      { name: 'فطيرة سكلانس', price: 30 },
    ]
  },
  {
    id: 'extras',
    name: 'اضافات',
    icon: '➕',
    items: [
      { name: 'استربس', price: 40 },
      { name: 'سوسيس', price: 40 },
      { name: 'شيش', price: 40 },
      { name: 'موتزاريلا', price: 30 },
    ]
  },
];

// ====== RENDER MENU ======
let currentCategory = 'all';

function renderMenu(category) {
  const container = document.getElementById('menuContainer');
  container.innerHTML = '';

  const categoriesToShow = category === 'all'
    ? menuData
    : menuData.filter(cat => cat.id === category);

  categoriesToShow.forEach((cat, catIndex) => {
    const group = document.createElement('div');
    group.className = 'category-group';
    group.style.animationDelay = `${catIndex * 0.08}s`;

    let noteHTML = cat.note ? `<p class="category-note">📌 ${cat.note}</p>` : '';

    let itemsHTML = '';
    cat.items.forEach(item => {
      let priceHTML = '';
      if (item.priceS !== undefined) {
        // Multi-size price (smash)
        priceHTML = `
          <div class="item-price multi-size">
            <span><span class="size-label">S</span> ${item.priceS}</span>
            <span><span class="size-label">M</span> ${item.priceM}</span>
            <span><span class="size-label">L</span> ${item.priceL}</span>
          </div>`;
      } else {
        priceHTML = `<div class="item-price">${item.price} ج</div>`;
      }

      const descHTML = item.desc ? `<p class="item-desc">${item.desc}</p>` : '';

      itemsHTML += `
        <div class="item-card">
          <div class="item-details">
            <h3 class="item-name">${item.name}</h3>
            ${descHTML}
          </div>
          ${priceHTML}
        </div>`;
    });

    group.innerHTML = `
      <div class="category-title">
        <span class="cat-icon">${cat.icon}</span>
        ${cat.name}
      </div>
      ${noteHTML}
      <div class="items-grid">
        ${itemsHTML}
      </div>`;

    container.appendChild(group);
  });
}

// ====== CATEGORY TABS ======
document.querySelectorAll('.cat-tab').forEach(tab => {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    currentCategory = this.dataset.cat;
    renderMenu(currentCategory);

    // Scroll to menu section smoothly
    const menuSection = document.getElementById('menu');
    const offset = 150;
    const top = menuSection.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ====== MOBILE MENU ======
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// ====== NAVBAR SCROLL EFFECT ======
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ====== INITIAL RENDER ======
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('all');
});

// ====== FLIPBOOK ======
let currentPage = 0;
const totalPages = document.querySelectorAll('.page').length;

function updateFlipbook() {
  const pages = document.querySelectorAll('.page');
  const dots = document.querySelectorAll('.page-dot');
  const counter = document.getElementById('pageCounter');
  const prevBtn = document.getElementById('flipPrev');
  const nextBtn = document.getElementById('flipNext');

  pages.forEach((page, i) => {
    page.classList.remove('active');
    if (i === currentPage) {
      page.classList.add('active');
    }
  });

  dots.forEach((dot, i) => {
    dot.classList.remove('active');
    if (i === currentPage) {
      dot.classList.add('active');
    }
  });

  if (counter) counter.textContent = `${currentPage + 1} / ${totalPages}`;
  if (prevBtn) prevBtn.disabled = currentPage === 0;
  if (nextBtn) nextBtn.disabled = currentPage === totalPages - 1;
}

function flipPage(direction) {
  const newPage = currentPage + direction;
  if (newPage < 0 || newPage >= totalPages) return;

  const pages = document.querySelectorAll('.page');
  const currentEl = pages[currentPage];

  // Add flip animation
  if (direction > 0) {
    currentEl.classList.add('flip-left');
  } else {
    currentEl.classList.add('flip-right');
  }

  setTimeout(() => {
    currentEl.classList.remove('flip-left', 'flip-right');
    currentPage = newPage;
    updateFlipbook();
  }, 250);
}

function goToPage(pageIndex) {
  if (pageIndex < 0 || pageIndex >= totalPages || pageIndex === currentPage) return;
  const direction = pageIndex > currentPage ? 1 : -1;
  const pages = document.querySelectorAll('.page');
  const currentEl = pages[currentPage];

  if (direction > 0) {
    currentEl.classList.add('flip-left');
  } else {
    currentEl.classList.add('flip-right');
  }

  setTimeout(() => {
    currentEl.classList.remove('flip-left', 'flip-right');
    currentPage = pageIndex;
    updateFlipbook();
  }, 250);
}

// Touch/Swipe support for flipbook
(function () {
  const bookWrapper = document.querySelector('.book-wrapper');
  if (!bookWrapper) return;

  let touchStartX = 0;
  let touchEndX = 0;

  bookWrapper.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  bookWrapper.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      // RTL: swipe left = next, swipe right = prev (reversed for RTL)
      if (diff > 0) {
        flipPage(-1); // swipe left in RTL = go back
      } else {
        flipPage(1); // swipe right in RTL = go forward
      }
    }
  }, { passive: true });
})();

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') flipPage(-1); // RTL
  if (e.key === 'ArrowLeft') flipPage(1); // RTL
});

// Initialize flipbook
updateFlipbook();
