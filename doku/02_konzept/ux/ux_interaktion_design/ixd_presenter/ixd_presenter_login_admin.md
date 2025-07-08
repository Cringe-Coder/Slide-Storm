# 🧩 Interaction Design – Presenter: Login & Admin

**Version:** 08.07.2025  
**Autor:** [mgsmsh/Maxim  
**Skizze:** [PDF ansehen](./ixd_presenter_login_admin.pdf)

---

## 🎯 Ziel

Ein Presenter kann sich ins System einloggen, seine Account-Daten verwalten und sich wieder ausloggen. Die Authentifizierung wird serverseitig über einen Token (z. B. JWT) oder Session abgewickelt.

---

## 📱 Views

### 1. LoginView

**Einstiegspunkt für Presenter**

**Elemente:**
- Eingabefeld: Benutzername oder E-Mail
- Eingabefeld: Passwort
- Button: „Login“
- (Optional) Fehlermeldung bei ungültigen Daten

**Interaktion:**
- Klick auf „Login“ sendet Daten an Backend
- Bei Erfolg → Weiterleitung zur Presenter-Startseite
- Token wird gespeichert (z. B. im LocalStorage)

---

### 1. RegisterView

**(Optional/in späterer version einbauen)**

---

### 2. SettingsView

**Adminbereich (nach Login über User-Icon erreichbar)**

**Elemente:**
- Aktuelle Benutzerinfo anzeigen
- Eingabefeld: Neues Passwort
- Button: „Passwort ändern“
- Button: „Logout“

**Interaktion:**
- Änderungen werden über PUT-/PATCH-Request gesendet
- Logout löscht Token und leitet zurück zum LoginView

---

## 🔄 Ablauf (Flow)

```plaintext
LoginView 
  → [Login Erfolgreich] 
    → Weiterleitung zur Startseite (z. B. Quiz-Übersicht)
      → Klick auf Benutzer-Icon → SettingsView
        → Passwort ändern oder Logout
```


## 📦 API Bezug

| Aktion          | API Call                    |
| --------------- | --------------------------- |
| Login           | POST /api/auth/login/       |
| Passwort ändern | PUT /api/users/me/password/ |
| Logout          | DELETE Token clientseitig   |
| Status prüfen   | GET /api/users/me/          |

---

## 🧠 Hinweise

- Login ist nur für Presenter notwendig (Gäste joinen ohne Login)
- Keine Registrierung vorgesehen im MVP (Benutzer werden vordefiniert)
- Token-Speicherung beachten (sicher vor XSS)
- Spätere Rollentrennung (z. B. Admin vs. Normal-User) denkbar
