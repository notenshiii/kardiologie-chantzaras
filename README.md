# Kardiologie Chantzaras — website static

Draft funcțional multipagină, realizat exclusiv cu HTML5, CSS3 și JavaScript vanilla. Nu necesită build, backend sau instalarea unor dependențe.

## Structură

```text
/
├── index.html                     # Homepage
├── servicii.html                  # Catalog servicii + filtre + FAQ
├── serviciu-cardiologie.html      # Model pagină detaliu serviciu
├── specialisti.html               # Echipă + filtre + modal profil
├── despre-noi.html                # Poveste, valori și facilități
├── contact.html                   # Date contact, hartă și formular
├── README.md
└── assets/
    ├── css/style.css              # Sistem vizual și responsive
    ├── js/main.js                 # Interacțiuni și date demo centralizate
    └── images/                    # Logo și fotografii locale
        └── service-images/
```

## Rulare

Varianta cea mai simplă: deschide `index.html` direct în browser.

Pentru testare printr-un server static, din directorul proiectului:

```bash
python3 -m http.server 8000
```

Apoi deschide `http://localhost:8000`.

## Date care trebuie înlocuite înainte de publicare

Datele demonstrative sunt marcate și prin comentarii în HTML/JavaScript.

- telefon, WhatsApp, email, adresă și program: obiectul `CLINIC_DATA` din `assets/js/main.js` și valorile fallback din HTML;
- locația din linkul Google Maps și iframe-ul hărții din `contact.html`;
- numele, fotografiile, funcțiile, competențele, experiența și limbile medicilor;
- opțiunile de specialiști din formularul de contact;
- povestea finală a clinicii și descrierea echipei fondatoare;
- lista exactă a echipamentelor și investigațiilor disponibile;
- testimonialele demonstrative de pe homepage;
- linkurile social media și politica de confidențialitate;
- domeniul/canonical URL și imaginea Open Graph absolută la publicare.

Nu au fost introduse tarife, certificări, premii, statistici sau promisiuni medicale neverificate.

## Formular fără backend

Formularele sunt validate în browser. Website-ul nu salvează și nu transmite automat datele. După validare:

- butonul „Generează emailul” deschide aplicația de email a utilizatorului prin `mailto:`;
- butonul „Deschide în WhatsApp” deschide WhatsApp cu un mesaj precompletat;
- utilizatorul verifică mesajul și confirmă manual trimiterea.

Pentru producție se poate conecta ulterior un serviciu de formulare sau un backend, împreună cu o politică de confidențialitate adecvată.

## Funcționalități incluse

- header sticky cu umbră la scroll și meniu mobil;
- filtrare servicii și specialiști;
- modal accesibil pentru profilurile medicilor;
- FAQ accordion;
- validare formulare și generare email/WhatsApp;
- animații discrete prin `IntersectionObserver`;
- respect pentru `prefers-reduced-motion`;
- buton back-to-top;
- an dinamic în footer;
- layout responsive la 1200, 992, 768 și 480 px;
- imagini locale, `alt`, dimensiuni declarate și lazy loading unde este potrivit.

## Imagini

Logo-ul original a fost copiat fără modificarea proporțiilor, simbolului, culorilor sau textului. Fotografiile sunt generate special pentru acest draft și sunt salvate local în `assets/images/`.
