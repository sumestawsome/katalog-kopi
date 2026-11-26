<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Coffee;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Admin default user
        User::updateOrCreate(
            ['email' => 'admin@kopi.test'],
            [
                'name' => 'Admin Kopi Nusantara',
                'password' => Hash::make('password'),
            ]
        );

        // 2. Kategori Kopi
        $categoriesData = [
            [
                'name' => 'Arabika',
                'slug' => 'arabika',
                'description' => 'Spesies kopi dataran tinggi (1.000-2.000 mdpl) dengan keasaman segar, aroma bunga/buah kompleks, body lembut hingga sedang, dan kadar kafein lebih rendah.',
            ],
            [
                'name' => 'Robusta',
                'slug' => 'robusta',
                'description' => 'Kopi tangguh dataran rendah-menengah (400-900 mdpl) dengan body tebal, rasa bold dominan cokelat gelap dan rempah, serta kadar kafein tinggi.',
            ],
            [
                'name' => 'Liberika',
                'slug' => 'liberika',
                'description' => 'Spesies kopi unik lahan gambut pesisir berdaun dan berbiji besar, dengan aroma buah nangka matang yang semerbak, body tebal, dan keasaman sangat rendah.',
            ],
            [
                'name' => 'Excelsa',
                'slug' => 'excelsa',
                'description' => 'Varian kopi eksotis dengan kombinasi rasa tart asam buah liar tropis (seperti asam jawa dan markisa) serta aroma rempah hangat.',
            ],
        ];

        $categories = [];
        foreach ($categoriesData as $cat) {
            $categories[$cat['slug']] = Category::updateOrCreate(
                ['slug' => $cat['slug']],
                $cat
            );
        }

        // 3. Data Kopi Nusantara (Minimal 8 data)
        $coffeesData = [
            [
                'category_id' => $categories['arabika']->id,
                'name' => 'Aceh Gayo',
                'slug' => 'aceh-gayo',
                'origin' => 'Dataran Tinggi Gayo, Aceh Tengah (1.200 - 1.600 mdpl)',
                'roast_level' => 'Medium',
                'acidity_level' => 'Sedang',
                'flavor_notes' => 'Dark Chocolate, Spices, Orange Zest, Brown Sugar',
                'brewing_method' => 'V60, Chemex, Aeropress',
                'summary' => 'Kopi Arabika legendaris tanah Gayo dengan aroma rempah harum, keasaman sitrus seimbang, dan aftertaste cokelat hitam manis yang panjang.',
                'knowledge_text' => "Sejarah & Terroir: Kopi Arabika Gayo telah dibudidayakan sejak 1908 di sekitar Danau Laut Tawar pada elevasi 1.200 hingga 1.600 mdpl. Tanah vulkanis yang kaya hara serta naungan pohon lamtoro menciptakan iklim mikro ideal. Proses pascapanen umumnya menggunakan metode semi-washed (wet-hulled / giling basah khas Indonesia).\n\nProfil Rasa & Sensori: Menghadirkan body medium-to-heavy yang lembut, keasaman sitrus manis (orange zest), rempah pala dan kapulaga halus, diakhiri dengan rasa manis karamel cokelat hitam.\n\nPanduan Seduh: Gunakan dripper V60 dengan rasio 1:15 (15g kopi, 225ml air), suhu air 91°C. Tuang blooming 45 detik dengan 40ml air, lanjutkan dua kali pour spiral perlahan hingga selesai dalam 2 menit 30 detik.\n\nKecocokan Lambung: Tingkat keasaman tergolong sedang dan cenderung aman bagi lambung normal hingga sensitif ringan bila diseduh dengan rasio seimbang dan tidak diminum saat kondisi perut benar-benar kosong.",
                'img' => null,
            ],
            [
                'category_id' => $categories['arabika']->id,
                'name' => 'Bali Kintamani',
                'slug' => 'bali-kintamani',
                'origin' => 'Kintamani, Bangli, Bali (1.100 - 1.500 mdpl)',
                'roast_level' => 'Light',
                'acidity_level' => 'Tinggi',
                'flavor_notes' => 'Citrus Mandarin, Lemongrass, Berries, Floral Jasmine',
                'brewing_method' => 'V60 Pour Over, Japanese Iced Coffee',
                'summary' => 'Arabika lereng Gunung Batur dengan karakter keasaman jeruk keprok cerah, aroma bunga melati semerbak, dan body ringan menyegarkan.',
                'knowledge_text' => "Sejarah & Terroir: Perkebunan kopi di Kintamani dikelola dalam sistem perserikatan adat Subak Abian yang memegang teguh filosofi Tri Hita Karana. Pohon kopi ditanam berdampingan (tumpangsari) dengan pohon jeruk keprok Kintamani dan serai, mentransfer karakter aromatik sitrus alami ke dalam ceri kopi melalui interaksi rizosfer tanah vulkanis Gunung Batur.\n\nProfil Rasa & Sensori: Karakter cup sangat bersih (clean cup), acidity tinggi yang cerah dan renyah (citric acidity), semburat aroma serai segar, bunga melati, dan buah beri merah.\n\nPanduan Seduh: Sangat ideal diseduh V60 Japanese Iced Coffee. Gunakan 18g kopi gilingan medium-fine, 120g es batu di server, dan seduh dengan 180ml air panas 93°C. Hasilnya ekstraksi manis-asam menyegarkan tanpa rasa getir.\n\nKecocokan Lambung: Karena acidity tinggi dan profil sangrai light, penderita maag akut atau GERD disarankan menyantap sarapan terlebih dahulu sebelum menikmati kopi ini, atau memilih metode cold drip untuk menurunkan kadar asam bebas.",
                'img' => null,
            ],
            [
                'category_id' => $categories['arabika']->id,
                'name' => 'Toraja Sapan',
                'slug' => 'toraja-sapan',
                'origin' => 'Sapan, Toraja Utara, Sulawesi Selatan (1.800 - 2.100 mdpl)',
                'roast_level' => 'Medium',
                'acidity_level' => 'Sedang',
                'flavor_notes' => 'Ripe Plum, Herbal, Cedar, Dark Caramel',
                'brewing_method' => 'Syphon, V60, French Press',
                'summary' => 'Arabika berelevasi ekstrem dari lereng Sesean dengan body tebal, sentuhan aroma herbal cedar, dan manis plum matang yang elegan.',
                'knowledge_text' => "Sejarah & Terroir: Dusun Sapan di Toraja Utara berada pada ketinggian spektakuler 1.800-2.100 mdpl di lereng Gunung Sesean. Udara pegunungan yang sangat dingin memperlambat metabolisme pohon kopi sehingga proses pembentukan glukosa alami pada biji berlangsung lebih lama dan menghasilkan kepadatan biji (density) yang tinggi.\n\nProfil Rasa & Sensori: Body padat creamy, keasaman apel malat (malic acid) yang halus, berpadu dengan buah plum hitam matang, aroma herbal hutan tropis, serta aftertaste kayu cedar manis yang mewah.\n\nPanduan Seduh: Sangat harmonis diseduh dengan Syphon Vacuum atau V60 rasio 1:16, suhu air 92°C dengan waktu tuang 2 menit 45 detik untuk mengekstrak kedalaman body dan nuansa herbalnya.\n\nKecocokan Lambung: Tergolong ramah lambung karena tingkat sangrai medium dan proses pematangan buah yang sempurna memecah senyawa asam klorogenat secara optimal.",
                'img' => null,
            ],
            [
                'category_id' => $categories['arabika']->id,
                'name' => 'Flores Bajawa',
                'slug' => 'flores-bajawa',
                'origin' => 'Bajawa, Ngada, Flores, NTT (1.200 - 1.550 mdpl)',
                'roast_level' => 'Medium',
                'acidity_level' => 'Rendah',
                'flavor_notes' => 'Hazelnut, Milk Chocolate, Sweet Tobacco, Caramel',
                'brewing_method' => 'Kalita Wave, French Press, Mokapot',
                'summary' => 'Arabika lembut dari tanah vulkanik Flores dengan profil rasa manis hazelnut, cokelat susu legit, dan keasaman rendah yang nyaman di lambung.',
                'knowledge_text' => "Sejarah & Terroir: Dataran tinggi Bajawa diapit oleh Gunung Inerie dan Gunung Ebulobo. Tanah vulkanik hitam andosol yang subur dibudidayakan secara organik tanpa pupuk sintetis oleh komunitas petani adat Ngada. Ceri dipetik matang merah sempurna lalu diproses full washed maupun wet hulled.\n\nProfil Rasa & Sensori: Karakter rasa dominan nutty-sweet dengan notes kacang hazelnut panggang, cokelat susu lembut, karamel leleh, dan sentuhan aroma tembakau manis (sweet tobacco) yang menenangkan.\n\nPanduan Seduh: Gunakan flat bottom dripper Kalita Wave 185, rasio 1:15, air bersuhu 90°C. Aliran ekstraksi yang merata menonjolkan kebulatan body dan manis alaminya.\n\nKecocokan Lambung: Sangat direkomendasikan bagi penikmat kopi yang memiliki perut sensitif atau penderita maag ringan karena tingkat keasamannya terendah di antara rumpun Arabika Nusantara.",
                'img' => null,
            ],
            [
                'category_id' => $categories['robusta']->id,
                'name' => 'Robusta Lampung',
                'slug' => 'robusta-lampung',
                'origin' => 'Tanggamus & Lampung Barat, Sumatra (600 - 900 mdpl)',
                'roast_level' => 'Dark',
                'acidity_level' => 'Rendah',
                'flavor_notes' => 'Dark Cocoa, Toasted Nut, Earthy, Molasses',
                'brewing_method' => 'Kopi Tubruk, Vietnam Drip, Espresso Based',
                'summary' => 'Legenda Robusta Nusantara dengan body ekstra pekat, aroma earthy hangat, dan cokelat murni tanpa asam, fondasi terbaik seduh tradisional.',
                'knowledge_text' => "Sejarah & Terroir: Lampung merupakan sentra produksi Robusta tertua dan terbesar di Indonesia. Perkebunan membentang di perbukitan Tanggamus dan Liwa. Biji diproses dry natural dijemur di pelataran semen di bawah terik matahari, menciptakan karakter biji berkadar kafein tinggi (2.2 - 2.8%) dengan ketahanan ekstra.\n\nProfil Rasa & Sensori: Body sangat tebal dan pekat (heavy syrupy body), minim keasaman, dominasi rasa kakao hitam pahit-manis, kacang panggang, gula tebu tetes (molasses), dan aroma tanah basah sehabis hujan.\n\nPanduan Seduh: Sempurna untuk Kopi Tubruk Tradisional (gilingan sangat halus, rasio 1:12 diseduh air mendidih 96°C diaduk 3 kali) atau Vietnam Drip dengan susu kental manis 20-30ml.\n\nKecocokan Lambung: Mengandung kafein tinggi yang merangsang asam lambung, sehingga sangat dianjurkan untuk tidak dikonsumsi saat perut kosong, atau dinikmati bersama susu untuk memoderasi intensitasnya.",
                'img' => null,
            ],
            [
                'category_id' => $categories['robusta']->id,
                'name' => 'Robusta Temanggung',
                'slug' => 'robusta-temanggung',
                'origin' => 'Lereng Gunung Sindoro & Sumbing, Jawa Tengah (700 - 1.000 mdpl)',
                'roast_level' => 'Medium',
                'acidity_level' => 'Rendah',
                'flavor_notes' => 'Toffee, Moka, Brown Sugar, Mild Spices',
                'brewing_method' => 'Tubruk Lanang, Aeropress, Espresso',
                'summary' => 'Fine Robusta lereng Sindoro-Sumbing dengan kelembutan rasa moka, aroma toffee manis, dan rasa pahit yang bersih tanpa getir berlebih.',
                'knowledge_text' => "Sejarah & Terroir: Ditanam di lembah antara dua gunung kembar Sindoro dan Sumbing pada ketinggian mendekati 1.000 mdpl. Petani Temanggung memelopori gerakan 'Petik Merah Fine Robusta' dengan fermentasi terkontrol (anaerobik / natural wine), mematahkan stigma bahwa Robusta selalu getir.\n\nProfil Rasa & Sensori: Body medium-high yang creamy, aftertaste moka dan cokelat toffee yang manis lembut, gula aren, serta selingan aroma rempah cengkeh tipis.\n\nPanduan Seduh: Gunakan Aeropress dengan metode inverted: 15g kopi gilingan medium-fine, 200ml air suhu 88°C, aduk 30 detik lalu tekan selama 30 detik. Menghasilkan ekstraksi moka pekat yang sangat bersih.\n\nKecocokan Lambung: Jauh lebih bersahabat dibanding Robusta biasa karena pengolahan petik merah menghasilkan senyawa kimia yang matang sempurna tanpa residu asam organik kasar.",
                'img' => null,
            ],
            [
                'category_id' => $categories['liberika']->id,
                'name' => 'Liberika Meranti',
                'slug' => 'liberika-meranti',
                'origin' => 'Rangsang Barat, Kepulauan Meranti, Riau (0 - 50 mdpl lahan gambut)',
                'roast_level' => 'Medium',
                'acidity_level' => 'Rendah',
                'flavor_notes' => 'Jackfruit (Nangka), Smokey Wood, Honey, Ripe Banana',
                'brewing_method' => 'French Press, Tubruk, Cold Brew',
                'summary' => 'Spesies langka tanah gambut pesisir Riau dengan ukuran biji raksasa, aroma harum nangka masak yang memikat, dan aftertaste manis asap madu.',
                'knowledge_text' => "Sejarah & Terroir: Coffea liberica varietas dewevrei yang tumbuh subur di lahan gambut pasang surut Kepulauan Meranti, Riau. Pohonnya kokoh tahan genangan air payau dan daunnya tahan hama karat daun. Bentuk buah dan bijinya hampir dua kali lipat lebih besar dibanding Arabika.\n\nProfil Rasa & Sensori: Ciri khas tak tertandingi berupa aroma semerbak buah nangka matang saat digiling. Body sangat tebal dengan keasaman hampir nol, rasa manis madu hutan, aroma kayu manis smokey, dan sentuhan pisang matang di ujung lidah.\n\nPanduan Seduh: Luar biasa diseduh Cold Brew (perendaman dingin 16-18 jam di lemari es dengan rasio 1:10). Seluruh karakter aromatik buah nangka tereksitasi penuh tanpa sentuhan pahit.\n\nKecocokan Lambung: Sangat aman bagi penderita asam lambung berkat keasaman alaminya yang sangat rendah dan profil kafein yang moderat (sekitar 1.1 - 1.4%).",
                'img' => null,
            ],
            [
                'category_id' => $categories['excelsa']->id,
                'name' => 'Excelsa Wonosobo',
                'slug' => 'excelsa-wonosobo',
                'origin' => 'Lereng Dieng, Wonosobo, Jawa Tengah (800 - 1.100 mdpl)',
                'roast_level' => 'Medium',
                'acidity_level' => 'Sedang',
                'flavor_notes' => 'Tart Tamarind, Passionfruit, Dark Fruit, Warm Cinnamon',
                'brewing_method' => 'V60, Aeropress, Mokapot',
                'summary' => 'Varian kopi eksotis lereng Dieng berkarakter tart asam buah asam jawa segar, markisa liar, dan rempah kayu manis yang memberikan petualangan rasa unik.',
                'knowledge_text' => "Sejarah & Terroir: Pohon Excelsa (Coffea liberica var. dewevrei / excelsa) tumbuh di lereng pegunungan Dieng, Wonosobo, seringkali tumbuh menjulang hingga 8-12 meter menyerupai pohon hutan lindung. Pohon ini memerlukan pemetikan manual dengan tangga bambu tinggi.\n\nProfil Rasa & Sensori: Cup profile yang eksentrik dan kompleks. Memadukan keasaman asam jawa (tamarind) yang segar, buah markisa, plum hitam, serta sensasi rempah kayu manis pada body medium-heavy.\n\nPanduan Seduh: Seduh manual memakai V60 dengan rasio 1:15, air bersuhu 89°C. Suhu yang tidak terlalu tinggi menjaga rasa tart buah tidak berubah menjadi getir.\n\nKecocokan Lambung: Keasamannya bersifat fruity tart namun tidak membakar kerongkongan. Tetap nyaman dinikmati setelah makan camilan atau biskuit.",
                'img' => null,
            ],
        ];

        foreach ($coffeesData as $c) {
            Coffee::updateOrCreate(
                ['slug' => $c['slug']],
                $c
            );
        }
    }
}
