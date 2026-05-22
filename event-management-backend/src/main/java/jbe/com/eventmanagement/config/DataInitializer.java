package jbe.com.eventmanagement.config;

import jbe.com.eventmanagement.entity.Events;
import jbe.com.eventmanagement.entity.Users;
import jbe.com.eventmanagement.enums.EventCategory;
import jbe.com.eventmanagement.enums.EventStatus;
import jbe.com.eventmanagement.repository.EventRepository;
import jbe.com.eventmanagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (eventRepository.count() > 0) return;

        // Seed user
        Users organizer = new Users();
        organizer.setFullName("EtkinlikPlan Ekibi");
        organizer.setEmail("info@etkinlikplan.com");
        organizer.setPassword(passwordEncoder.encode("demo1234"));
        organizer.setEnabled(true);
        organizer.setCreatedAt(LocalDateTime.now());
        organizer = userRepository.save(organizer);

        LocalDate today = LocalDate.now();

        List<Object[]> seeds = List.of(
            // [title, desc, location, category, daysFromNow, time]

            // MÜZİK
            new Object[]{"İstanbul Caz Festivali 2026",
                "Dünyanın en ünlü caz müzisyenleri İstanbul'da bir araya geliyor. Bosphorus kıyısında unutulmaz bir gece sizi bekliyor.",
                "Harbiye Açıkhava Tiyatrosu, İstanbul", EventCategory.MUSIC, 3, "20:00"},
            new Object[]{"Akustik Gece: Doğa ile Müzik",
                "Doğanın ortasında, ateş başında akustik müzik keyfi. Yerel sanatçıların sahne alacağı bu gece için yerinizi ayırtın.",
                "Belgrad Ormanı Amfi Tiyatro, İstanbul", EventCategory.MUSIC, 5, "19:30"},
            new Object[]{"Klasik Müzik Konseri – Beethoven Geceleri",
                "İstanbul Devlet Senfoni Orkestrası, Beethoven'ın en sevilen eserlerini yorumluyor. Bir baş yapıt akşamına davetlisiniz.",
                "Cemal Reşit Rey Konser Salonu, İstanbul", EventCategory.MUSIC, 12, "20:30"},

            // SPOR
            new Object[]{"Boğaz Koşusu 2026",
                "İstanbul'un iki yakasını birleştiren efsanevi koşu. 5K, 10K ve yarı maraton kategorilerinde binlerce koşucu ile buluşun.",
                "Sultanahmet Meydanı, İstanbul", EventCategory.SPORT, 2, "08:00"},
            new Object[]{"Beach Volleyball Turnuvası",
                "Tatil köyü ortamında profesyonel plaj voleybolu. Takımınızı kur, sahaya çık, şampiyonluk için savaş.",
                "Çeşme Altın Yunus Plajı, İzmir", EventCategory.SPORT, 6, "10:00"},
            new Object[]{"Yoga ve Meditasyon Kampı",
                "Hafta sonu boyunca deneyimli eğitmenler eşliğinde yoga, nefes egzersizleri ve derin meditasyon seansları.",
                "Ölüdeniz Plajı, Muğla", EventCategory.SPORT, 8, "07:30"},

            // TEKNOLOJİ
            new Object[]{"TechSummit Türkiye 2026",
                "Yapay zeka, blockchain ve Web3 alanlarında Türkiye'nin en büyük teknoloji zirvesi. 50+ konuşmacı, 3000+ katılımcı.",
                "İstanbul Kongre Merkezi, İstanbul", EventCategory.TECHNOLOGY, 1, "09:00"},
            new Object[]{"Flutter & Dart Hackathon",
                "24 saatlik maraton kodlama etkinliği. En iyi mobil uygulama ekibine 50.000 TL ödül! Takımını oluştur, fikrini hayata geçir.",
                "Zorlu PSM Teknoloji Merkezi, İstanbul", EventCategory.TECHNOLOGY, 4, "10:00"},
            new Object[]{"Yapay Zeka ile Geleceği Tasarla",
                "ChatGPT, Midjourney ve Gemini araçlarını kullanarak yaratıcı projeler geliştirme atölyesi. Başlangıç seviyesi uygun.",
                "Ankara Hackerspace, Ankara", EventCategory.TECHNOLOGY, 10, "14:00"},
            new Object[]{"Siber Güvenlik Konferansı",
                "Etik hacking, penetrasyon testi ve kurumsal güvenlik stratejileri üzerine Türkiye'nin önde gelen uzmanlarıyla.",
                "Bilkent Üniversitesi Konferans Salonu, Ankara", EventCategory.TECHNOLOGY, 15, "09:30"},

            // SANAT
            new Object[]{"Çağdaş Sanat Sergisi: Sınırlar Arasında",
                "15 ülkeden 60 sanatçının eserlerinin yer aldığı kapsamlı çağdaş sanat sergisi. Mimari, heykel ve video art bir arada.",
                "Istanbul Modern, İstanbul", EventCategory.ART, 0, "10:00"},
            new Object[]{"Heykel Atölyesi: Kilden Sanata",
                "Profesyonel heykeltraş rehberliğinde kil çalışması. Kendi özgün heykelinizi yaratın, pişirin ve eve götürün.",
                "Moda Sanat Atölyesi, İstanbul", EventCategory.ART, 7, "11:00"},
            new Object[]{"Sokak Sanatı Turu: Kadıköy",
                "Kadıköy'ün renkli duvarlarını ve sokak sanatçılarının eserlerini uzman rehber eşliğinde keşfet.",
                "Kadıköy İskele Meydanı, İstanbul", EventCategory.ART, 3, "14:00"},

            // EĞİTİM
            new Object[]{"Girişimcilik Zirvesi 2026",
                "Startup ekosistemi, yatırım fırsatları ve ölçeklendirme stratejileri üzerine Türkiye'nin en büyük girişimcilik buluşması.",
                "Sabancı Center, İstanbul", EventCategory.EDUCATION, 5, "09:00"},
            new Object[]{"Fotoğrafçılık Masterclass",
                "Ünlü fotoğrafçı Mert Alas ile portre, manzara ve ürün fotoğrafçılığı üzerine yoğun bir günlük atölye.",
                "Nikon Eğitim Merkezi, İstanbul", EventCategory.EDUCATION, 9, "10:00"},
            new Object[]{"Python ile Veri Bilimi Bootcamp",
                "3 günlük yoğun eğitimde veri analizi, makine öğrenmesi temelleri ve gerçek dünya projeleri. Laptop getirmeyi unutmayın.",
                "Üsküdar Üniversitesi, İstanbul", EventCategory.EDUCATION, 11, "09:00"},

            // YEMEK
            new Object[]{"Ege Mutfağı Şöleni",
                "İzmir'in ünlü şefleri, Ege'nin en taze malzemeleriyle yöresel lezzetleri sunarken yemek pişirme sırlarını paylaşıyor.",
                "Kordon Fuar Alanı, İzmir", EventCategory.FOOD, 2, "12:00"},
            new Object[]{"Wine & Cheese Festivali",
                "Türkiye'nin en iyi şaraphane ve peynir üreticilerinin buluştuğu tatma etkinliği. Bilet fiyatına sınırsız tadım dahil.",
                "Çırağan Sarayı Bahçesi, İstanbul", EventCategory.FOOD, 6, "18:00"},
            new Object[]{"Street Food Festivali Ankara",
                "40'tan fazla sokak lezzeti satıcısı, canlı müzik ve yemek yarışmaları. Tüm aile için unutulmaz bir hafta sonu.",
                "Gençlik Parkı, Ankara", EventCategory.FOOD, 4, "11:00"},

            // İŞ
            new Object[]{"Liderlik ve Yönetim Zirvesi",
                "Fortune 500 şirketlerinin CEO'ları ve yönetim uzmanları ile liderlik, motivasyon ve kurumsal dönüşüm üzerine.",
                "Sheraton Grand Oteli, İstanbul", EventCategory.BUSINESS, 7, "09:30"},
            new Object[]{"Dijital Pazarlama Konferansı",
                "SEO, sosyal medya stratejileri, influencer marketing ve e-ticaret trendleri üzerine sektörün en büyük buluşması.",
                "Haliç Kongre Merkezi, İstanbul", EventCategory.BUSINESS, 13, "10:00"},

            // DİĞER
            new Object[]{"Geleneksel El Sanatları Pazarı",
                "Anadolu'nun dört bir yanından gelen el sanatları ustaları ve el yapımı ürünler. Alışveriş, atölye ve kültürel gösteriler.",
                "Topkapı Sarayı Bahçesi, İstanbul", EventCategory.OTHER, 1, "10:00"},
            new Object[]{"Çocuk Tiyatro Festivali",
                "3-12 yaş arası çocuklar için özel hazırlanmış interaktif tiyatro gösterileri. Hafta boyunca farklı oyunlar sahneleniyor.",
                "Kültürpark Amfi Tiyatrosu, İzmir", EventCategory.OTHER, 5, "14:00"}
        );

        for (Object[] s : seeds) {
            Events e = new Events();
            e.setTitle((String) s[0]);
            e.setDescription((String) s[1]);
            e.setLocation((String) s[2]);
            e.setEventCategory((EventCategory) s[3]);
            e.setEventDate(today.plusDays((int) s[4]));
            e.setEventTime(LocalTime.parse((String) s[5]));
            e.setEventStatus(EventStatus.PUBLISHED);
            e.setOwner(organizer);
            e.setCreatedAt(LocalDateTime.now());
            eventRepository.save(e);
        }
    }
}
