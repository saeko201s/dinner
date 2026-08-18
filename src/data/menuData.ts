export type CategoryId =
  | 'all'
  | 'signatures'
  | 'grills'
  | 'mains'
  | 'burgers'
  | 'pasta-pizza'
  | 'appetizers'
  | 'desserts'
  | 'beverages';

export type DietaryTag =
  | 'spicy'
  | 'vegetarian'
  | 'chef-choice'
  | 'bestseller'
  | 'gluten-free'
  | 'organic'
  | 'new';

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
  calories: number;
}

export interface Dish {
  id: string;
  categoryId: CategoryId;
  nameAr: string;
  descriptionAr: string;
  price: number;
  oldPrice?: number;
  calories: number;
  prepTimeMinutes: number;
  portions: string;
  rating: number;
  reviewCount: number;
  image: string;
  tags: DietaryTag[];
  ingredientsAr: string[];
  allergensAr?: string[];
  allowsCookingLevel?: boolean;
  availableExtras?: ExtraOption[];
  isFeaturedBento?: boolean;
  bentoSpan?: string;
  bentoBadge?: string;
  isChefStory?: boolean;
  storyHighlight?: string;
}

export interface Category {
  id: CategoryId;
  nameAr: string;
  iconName: string;
  badge?: string;
}

export const CATEGORIES: Category[] = [
  { id: 'all', nameAr: 'كل القائمة', iconName: 'Sparkles' },
  { id: 'signatures', nameAr: 'توقيع الشيف', iconName: 'Crown', badge: 'مميز' },
  { id: 'grills', nameAr: 'المشاوي والستيك', iconName: 'Flame', badge: 'فاخر' },
  { id: 'mains', nameAr: 'الأطباق الرئيسية', iconName: 'Utensils' },
  { id: 'burgers', nameAr: 'البرغر والسندويش', iconName: 'Sandwich' },
  { id: 'pasta-pizza', nameAr: 'الباستا والبيتزا', iconName: 'Wheat' },
  { id: 'appetizers', nameAr: 'المقبلات والشوربات', iconName: 'Soup' },
  { id: 'desserts', nameAr: 'الحلويات الفاخرة', iconName: 'CakeSlice' },
  { id: 'beverages', nameAr: 'المشروبات والعصائر', iconName: 'GlassWater' },
];

export const DISHES: Dish[] = [
  {
    id: 'wagyu-ribeye-gold',
    categoryId: 'grills',
    nameAr: 'ستيك واغيو بلاك أنغوس الفاخر',
    descriptionAr: 'قطعة ريب آي يابانية A5 معتقة لمدة 45 يوماً، مشوية على الفحم النباتي الطبيعي مع زبدة الأعشاب البرية وملح الهيمالايا المدخن وثوم الأكاسيا.',
    price: 48000,
    oldPrice: 55000,
    calories: 680,
    prepTimeMinutes: 22,
    portions: 'شخص - شخصين',
    rating: 4.98,
    reviewCount: 342,
    image: '/images/steak.jpg',
    tags: ['chef-choice', 'bestseller'],
    ingredientsAr: ['لحم واغيو A5', 'زبدة إكليل الجبل', 'ملح صخري مدخن', 'ثوم محمص', 'فلفل أسود فاخر'],
    allergensAr: ['ألبان'],
    allowsCookingLevel: true,
    availableExtras: [
      { id: 'truffle-butter', name: 'زبدة الكمأة السوداء الفاخرة', price: 5000, calories: 120 },
      { id: 'mushrooms', name: 'فطر بري مشوي مع الثوم', price: 4000, calories: 90 },
      { id: 'sauce-pepper', name: 'صوص الفلفل الأسود والزعتر', price: 3000, calories: 80 },
    ],
    isFeaturedBento: true,
    bentoSpan: 'col-span-12 lg:col-span-8',
    bentoBadge: '👑 توقيع الشيف الفاخر',
    isChefStory: true,
    storyHighlight: 'واغيو معتق فاخر',
  },
  {
    id: 'iraqi-kebab-royal',
    categoryId: 'grills',
    nameAr: 'مشاوي لوميير الملكية (كباب وتكة غنم)',
    descriptionAr: 'تشكيلة فاخرة من كباب اللحم العراقي باللية البلدية وتكة لحم الغنم الطازج المشوي على الفحم مع خبز التنور الساخن، الطماطم المشوية والبصل بالسماق.',
    price: 28000,
    oldPrice: 32000,
    calories: 750,
    prepTimeMinutes: 18,
    portions: 'شخصين (مشاركة)',
    rating: 4.97,
    reviewCount: 420,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    tags: ['bestseller', 'chef-choice'],
    ingredientsAr: ['لحم غنم طازج', 'لية عربية', 'خبز تنور حار', 'طماطم وفلفل مشوي', 'سماق بلدي'],
    allergensAr: ['غلوتين'],
    availableExtras: [
      { id: 'extra-skewer', name: 'شيش كباب إضافي', price: 7000, calories: 220 },
      { id: 'rice-portion', name: 'صحن رز بالزعفران والمكسرات', price: 4000, calories: 280 },
    ],
    isFeaturedBento: true,
    bentoSpan: 'col-span-12 lg:col-span-4',
    bentoBadge: '🔥 الأكثر طلباً',
    isChefStory: true,
    storyHighlight: 'مشاوي عراقية ملكية',
  },
  {
    id: 'quzi-lamb-shank',
    categoryId: 'mains',
    nameAr: 'قوزي لحم غنم على تمن الزعفران',
    descriptionAr: 'موزة لحم غنم طازجة مطهوة على نار هادئة لمدة 6 ساعات حتى الذوبان، تقدم فوق أرز بسمتي بالزعفران مع الشعرية، المكسرات المحمصة ومرق الفاصوليا.',
    price: 34000,
    calories: 890,
    prepTimeMinutes: 20,
    portions: 'شخص - شخصين',
    rating: 4.96,
    reviewCount: 295,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    tags: ['chef-choice', 'bestseller'],
    ingredientsAr: ['موزة لحم غنم', 'رز بسمتي بالزعفران', 'كاجو ولوز وصنوبر', 'هيل وقرفة', 'مرق خاص'],
    allergensAr: ['مكسرات'],
    availableExtras: [
      { id: 'extra-nuts', name: 'مكسرات محمصة إضافية', price: 3000, calories: 150 },
      { id: 'marag-extra', name: 'مرق بامية عراقي جانبي', price: 4000, calories: 130 },
    ],
    isFeaturedBento: true,
    bentoSpan: 'col-span-12 lg:col-span-4',
    bentoBadge: '✨ النكهة الأصيلة',
    isChefStory: true,
    storyHighlight: 'قوزي على تمن زعفراني',
  },
  {
    id: 'truffle-burrata-pasta',
    categoryId: 'pasta-pizza',
    nameAr: 'تاجلياتيل البوراتا الإيطالية بالكمأة',
    descriptionAr: 'باستا تاجلياتيل يدوية الصنع طازجة، مغمورة في صوص جبن البارميزان المعتق 24 شهراً وشرائح الكمأة السوداء تعلوها كرة بوراتا كريمية فاخرة.',
    price: 24000,
    calories: 590,
    prepTimeMinutes: 16,
    portions: 'شخص واحد',
    rating: 4.95,
    reviewCount: 215,
    image: '/images/pasta.jpg',
    tags: ['vegetarian', 'bestseller', 'chef-choice'],
    ingredientsAr: ['باستا طازجة يدوية', 'جبنة بوراتا كريمية', 'كمأة سوداء طازجة', 'كريمة بارميزان معتقة', 'زيت زيتون بكر ممتاز'],
    allergensAr: ['غلوتين', 'ألبان', 'بيض'],
    availableExtras: [
      { id: 'extra-truffle', name: 'بشر كمأة إضافي', price: 6000, calories: 15 },
      { id: 'wild-mushrooms', name: 'فطر بري سوتيه', price: 4000, calories: 45 },
    ],
    isFeaturedBento: true,
    bentoSpan: 'col-span-12 lg:col-span-4',
    bentoBadge: '🌱 الأكثر تميزاً',
    isChefStory: true,
    storyHighlight: 'بوراتا وكمأة طازجة',
  },
  {
    id: 'wagyu-gold-burger',
    categoryId: 'burgers',
    nameAr: 'برغر لوميير واغيو المدخن الفاخر',
    descriptionAr: 'شريحتان من لحم الواغيو المدخن بجبن الشيدر المعتّق السائل، مربى البصل المكرمل بالبلسميك، صوص الترافل السري في خبز بريوش لامع وهش.',
    price: 18000,
    oldPrice: 22000,
    calories: 740,
    prepTimeMinutes: 14,
    portions: 'شخص واحد',
    rating: 4.92,
    reviewCount: 480,
    image: '/images/burger.jpg',
    tags: ['bestseller', 'new'],
    ingredientsAr: ['لحم واغيو مفروم طازج', 'شيدر إنجليزي معتق', 'مربى بصل مكرمل', 'مايونيز الكمأة', 'خبز بريوش طازج'],
    allergensAr: ['غلوتين', 'ألبان', 'بيض'],
    availableExtras: [
      { id: 'truffle-fries', name: 'بطاطس الترافل والبارميزان الجانبية', price: 5000, calories: 260 },
      { id: 'extra-wagyu-patty', name: 'شريحة واغيو إضافية', price: 6000, calories: 280 },
      { id: 'cheddar-melt', name: 'شلال جبن شيدر ذائب', price: 3000, calories: 160 },
    ],
    isFeaturedBento: true,
    bentoSpan: 'col-span-12 lg:col-span-4',
    bentoBadge: '🍔 البرغر رقم #1',
    isChefStory: true,
    storyHighlight: 'دبل واغيو بريميوم',
  },
  {
    id: 'black-truffle-artisan-pizza',
    categoryId: 'pasta-pizza',
    nameAr: 'بيتزا نابوليتانا الكمأة وفطر الغابات',
    descriptionAr: 'عجينة مخمرة طبيعياً لمدة 72 ساعة، مخبوزة في فرن الحطب بدرجة حرارة عالية، مع جبنة الموزاريلا المدخنة، فطر البورشيني وزيت الكمأة البيضاء.',
    price: 21000,
    calories: 780,
    prepTimeMinutes: 14,
    portions: '2-3 أشخاص (مشاركة)',
    rating: 4.93,
    reviewCount: 380,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    tags: ['vegetarian', 'bestseller'],
    ingredientsAr: ['عجين مخمر 72 ساعة', 'موزاريلا بوفالو', 'فطر بورشيني بري', 'زيت ترافل أبيض', 'ريحان إيطالي طازج'],
    allergensAr: ['غلوتين', 'ألبان'],
  },
  {
    id: 'grilled-salmon-lemon',
    categoryId: 'mains',
    nameAr: 'سلمون نرويجي مشوي بصوص الزبدة والليمون',
    descriptionAr: 'شريحة سلمون نرويجي طازجة مشوية ببراعة مع جلد مقرمش، تقدم مع بطاطس بوريه ناعمة وهليون أخضر مطهو على البخار مع صوص الشبت والليمون.',
    price: 32000,
    calories: 520,
    prepTimeMinutes: 18,
    portions: 'شخص واحد',
    rating: 4.94,
    reviewCount: 210,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    tags: ['chef-choice', 'gluten-free'],
    ingredientsAr: ['سلمون نرويجي طازج', 'زبدة فرنسية', 'ليمون طازج وشبت', 'بطاطس بوريه', 'هليون أخضر'],
    allergensAr: ['أسماك', 'ألبان'],
    availableExtras: [
      { id: 'extra-asparagus', name: 'هليون مشوي إضافي', price: 4000, calories: 40 },
    ],
  },
  {
    id: 'crispy-chicken-burger',
    categoryId: 'burgers',
    nameAr: 'كرسبي تشيكن لوميير الذهبي',
    descriptionAr: 'صدر دجاج مقرمش متبل ببهارات لوميير الخاصة مع جبنة الجودة الذائبة، خس مقرمش، صوص المايبل سريراتشا الحار في خبز البريوش.',
    price: 15000,
    calories: 660,
    prepTimeMinutes: 12,
    portions: 'شخص واحد',
    rating: 4.88,
    reviewCount: 310,
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    tags: ['spicy', 'bestseller'],
    ingredientsAr: ['صدر دجاج مقرمش', 'جبنة جودة', 'خس وصوص حار حلو', 'خبز بريوش'],
    allergensAr: ['غلوتين', 'ألبان', 'بيض'],
  },
  {
    id: 'burrata-heirloom-salad',
    categoryId: 'appetizers',
    nameAr: 'سلطة البوراتا مع التين والرمان المشوي',
    descriptionAr: 'جبنة بوراتا كريمية طازجة مع طماطم ملونة عضوية، تين طازج، جرجير بري، حب الرمان، صنوبر محمص ودبس رمان بلدي مع زيت الزيتون البكر.',
    price: 14000,
    calories: 380,
    prepTimeMinutes: 10,
    portions: 'شخصين (مشاركة)',
    rating: 4.89,
    reviewCount: 180,
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23963?auto=format&fit=crop&w=800&q=80',
    tags: ['vegetarian', 'gluten-free', 'organic'],
    ingredientsAr: ['جبنة بوراتا', 'طماطم عضوية', 'تين ورمان', 'صنوبر محمص', 'دبس رمان بلدي'],
    allergensAr: ['ألبان', 'مكسرات'],
  },
  {
    id: 'crispy-calamari-truffle',
    categoryId: 'appetizers',
    nameAr: 'كالاماري مقرمش مع صوص التارتار بالليمون',
    descriptionAr: 'حلقات كالاماري بحرية مقرمشة ومتبلة ببهارات الأعشاب، تقدم مع صوص أيولي الليمون الأسود وبابريكا مدخنة وشرائح ليمون طازجة.',
    price: 13000,
    calories: 420,
    prepTimeMinutes: 12,
    portions: 'طبق مقبلات سخي',
    rating: 4.85,
    reviewCount: 140,
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
    tags: ['bestseller'],
    ingredientsAr: ['حبار طازج', 'تتبيلة مقرمشة', 'ليمون', 'أيولي ثوم', 'بابريكا مدخنة'],
    allergensAr: ['مأكولات بحرية', 'غلوتين', 'بيض'],
  },
  {
    id: 'lentil-soup-lumiere',
    categoryId: 'appetizers',
    nameAr: 'شوربة العدس الملكية مع الخبز المحمص',
    descriptionAr: 'شوربة عدس تركي كريمية مطهوة بالكمون وزيت الزيتون البكر والليمون، تقدم مع قطع الخبز المقرمشة وزبدة البابريكا الساخنة.',
    price: 7000,
    calories: 210,
    prepTimeMinutes: 8,
    portions: 'شخص واحد',
    rating: 4.91,
    reviewCount: 220,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    tags: ['vegetarian', 'organic'],
    ingredientsAr: ['عدس أصفر بلدي', 'كمون ولمون', 'زيت زيتون', 'خبز محمص ذهبي'],
    allergensAr: ['غلوتين'],
  },
  {
    id: 'pistachio-kunafa-cake',
    categoryId: 'desserts',
    nameAr: 'تشيزكيك كنافة الفستق الزمردية',
    descriptionAr: 'طبقات مقرمشة من خيوط الكنافة الذهبية المحمصة، محشوة بموس الفستق الحلبي النقي مع جبنة الماسكاربوني وشراب الورد وكرات الآيسكريم.',
    price: 12000,
    calories: 490,
    prepTimeMinutes: 10,
    portions: 'شخص - شخصين',
    rating: 4.99,
    reviewCount: 520,
    image: '/images/kunafa.jpg',
    tags: ['bestseller', 'chef-choice', 'organic'],
    ingredientsAr: ['فستق حلبي بيور', 'جبن ماسكاربوني', 'كنافة ذهبية مقرمشة', 'شراب ماء ورد', 'آيسكريم فانيليا'],
    allergensAr: ['مكسرات', 'ألبان', 'غلوتين'],
    availableExtras: [
      { id: 'vanilla-icecream', name: 'كرة آيسكريم إضافية', price: 3000, calories: 140 },
      { id: 'pistachio-shot', name: 'شوت صوص فستق ساخن إضافي', price: 3000, calories: 95 },
    ],
    isChefStory: true,
    storyHighlight: 'كنافة فستق ملكية',
  },
  {
    id: 'san-sebastian-gold',
    categoryId: 'desserts',
    nameAr: 'كيكة سان سباستيان بصوص الشوكولاتة الساخنة',
    descriptionAr: 'تشيزكيك الباسك الإسبانية بقوام كريمي ذائب من الداخل وقشرة مكرملة داكنة، تقدم مع شلال من صوص الشوكولاتة البلجيكية الساخنة.',
    price: 11000,
    calories: 520,
    prepTimeMinutes: 8,
    portions: 'قطعة وفيرة',
    rating: 4.95,
    reviewCount: 390,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    tags: ['bestseller'],
    ingredientsAr: ['جبن كريمي إسباني', 'شوكولاتة بلجيكية فاخرة', 'كريمة طازجة', 'فانيليا طبيعية'],
    allergensAr: ['ألبان', 'بيض'],
  },
  {
    id: 'smoked-lumiere-cocktail',
    categoryId: 'beverages',
    nameAr: 'عصير لوميير المميز بالفواكه الاستوائية',
    descriptionAr: 'توليفة منعشة وساحرة من فاكهة التنين، الباشن فروت الطازج، ماء الورد والنعناع والليمون، تقدم باردة ومنعشة للغاية.',
    price: 8000,
    calories: 120,
    prepTimeMinutes: 6,
    portions: 'كوب فاخر كبير',
    rating: 4.96,
    reviewCount: 310,
    image: '/images/cocktail.jpg',
    tags: ['organic', 'bestseller', 'gluten-free'],
    ingredientsAr: ['دراجون فروت طبيعي', 'باشن فروت معصور', 'نعناع طازج', 'ثلج وليمون'],
    allergensAr: [],
    isChefStory: true,
    storyHighlight: 'عصير لوميير المنعش',
  },
  {
    id: 'spanish-latte-lumiere',
    categoryId: 'beverages',
    nameAr: 'سبانش لاتيه مثلج بالكراميل',
    descriptionAr: 'إسبريسو مختص مستخلص باحتراف، ممزوج بالحليب البارد والمكثف مع صوص الكراميل ورغوة غنية تعلوها بودرة الكاكاو الفاخر.',
    price: 6000,
    calories: 210,
    prepTimeMinutes: 5,
    portions: 'كوب مثلج',
    rating: 4.89,
    reviewCount: 420,
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    tags: ['bestseller'],
    ingredientsAr: ['بن مختص', 'حليب مكثف', 'كراميل', 'حليب طازج', 'كاكاو'],
    allergensAr: ['ألبان'],
  },
  {
    id: 'fresh-orange-juice',
    categoryId: 'beverages',
    nameAr: 'عصير برتقال طبيعي معصور طازجاً',
    descriptionAr: 'برتقال فالنسيا طبيعي 100% معصور مباشرة عند الطلب بدون أي إضافات سكر أو ماء.',
    price: 5000,
    calories: 110,
    prepTimeMinutes: 4,
    portions: 'كوب كبير',
    rating: 4.92,
    reviewCount: 160,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
    tags: ['organic', 'gluten-free'],
    ingredientsAr: ['برتقال طازج معصور 100%'],
    allergensAr: [],
  }
];
