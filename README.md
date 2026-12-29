# Nexora Industrial

Design Detailed Document (DDD) for Practical Work II, *Your first startup*. Fundamentals of Computer Engineering, Universidad Francisco de Vitoria, Group 4.

> Work in progress. Anything marked **TODO** still has to be completed by the team.

- **Repository:** https://github.com/facuglait/nexora-industrial
- **Live website:** TODO (add the GitHub Pages URL once it is published)

## Startup overview

Nexora Industrial is a fictional startup that offers a software platform to supervise and coordinate highly automated factories. It is based on the topic of our Practical Work I: dark factories, which are factories that can run with very little human intervention.

### Product definition

The platform has five main functions:

| Function | What it does |
|---|---|
| Automation Management | Supervises and coordinates industrial robots and automated machinery |
| Predictive Maintenance | Analyses data to detect possible breakdowns in advance |
| Production Monitoring | Tracks production processes in real time |
| Energy Optimization | Finds ways to reduce energy consumption |
| Digital Twin | Creates a virtual copy of a factory to simulate and analyse its processes |

### Team and roles

| Member | Role in the startup | Section of the website |
|---|---|---|
| Ángel Fernández Alonso | TODO | Home, Partners |
| Ashton Miguel Gadia Abrenilla | TODO | Team, individual team pages |
| Facundo Glait | TODO | Contact |
| Giovanna Cherchi Hernández | TODO | News |
| Juan Gil López | TODO | Product, About Us |
| Yago Martín Fernández | TODO | FAQ and legal |

### Navigation map

```
index.html (Home)
└── public/
    ├── product.html
    ├── about.html
    ├── team.html
    │   └── one personal page per member (TODO: add file names)
    ├── news.html
    ├── partners.html
    ├── contact.html
    └── faq.html
404.html (error page)
```

### Technical notes

- Static website: it has no backend and no database.
- `index.html` is in the root folder, so GitHub Pages can use it as the landing page. The other pages are in `public/`.
- All pages share one stylesheet, `css/style.css`, so they have the same colours, fonts, menu and footer.
- Images are in `images/`.

## 1. Product Design

In Practical Work I we studied how dark factories work, and the technologies behind them: industrial robots, sensors, MES systems, autonomous decision-making and digital twins. We also studied their limits, such as technical failures, cyberattacks and the need for human supervision.

Nexora comes from that research.

- **The problem:** an automated factory depends on many robots, machines and sensors working together. If something fails and nobody sees it in time, production stops.
- **The user:** companies that want to automate their factories, or that already have automated lines and need to manage them.
- **The value proposition:** one platform to see what is happening in the factory, detect problems early and make better decisions, while people stay in control.

On the website, Home presents this idea and the five functions, Product explains them in detail, and News shows real cases of automated factories (Xiaomi, FANUC and BMW) that we had already studied in Practical Work I.

## 2. Role Assignment Criteria

TODO: assign the roles (CEO, CTO, CPO, CMO, COO, CFO, UX/UI Lead) and explain why each person has theirs, based on skills, strengths, interests and workload.

## 3. Technologies Used

- **HTML:** structure and content of every page.
- **CSS:** design of the website. We use variables for the colours, Grid and Flexbox for the layout, and media queries to adapt the pages to mobile screens.
- **JavaScript:** it runs only in the browser, with no backend.
  - `js/main.js` is shared by the pages. It opens and closes the menu on small screens, animates blocks when they appear on scroll and adds a "back to top" button. The animations are turned off if the user prefers reduced motion.
  - `js/contact.js` validates the contact form, shows an error message next to each field and displays a confirmation without reloading the page. No data is sent or stored.
- **Git and GitHub:** version control and teamwork.
- **GitHub Pages:** TODO once it is active. We will use it for the publication of the website.
- **AI tools:** used to develop the product idea and to help write part of the code and content, including the News page and the first draft of this document. TODO: each member adds how they used them.

TODO: what we learned by working with these technologies.

## 4. Partner Selection

These are real companies related to our sector. They are included for academic purposes and have no real agreement with Nexora.

| Company | Relation to Nexora |
|---|---|
| ABB | Industrial robots and automation technologies |
| FANUC | Industrial robots, CNC systems and factory automation. We also studied it in Practical Work I |
| Schneider Electric | Energy management and industrial automation, linked to our Energy Optimization function |
| Rockwell Automation | Industrial control systems and software, linked to our Automation Management function |

TODO: explain what value these connections bring to the startup.

## 5. Description of Our Team Work

We divided the website into sections and each member chose theirs in a group poll. We agreed to work in a single shared repository and to use one common stylesheet, so that every page has the same style. Ángel uploaded the first version of the stylesheet together with Home and Partners, and the other pages are built on it.

TODO: complete this section when the website is finished.

## 6. Problems During the Development

- **Files from another project in the repository.** The first upload included files from a different website. They were removed and the correct files were uploaded again.
- **Keeping the same style.** Several people were working on different pages, so there was a risk that each one would look different. We solved it with a common stylesheet.

TODO: add other design, coordination or GitHub Pages problems.

## 7. Conclusions

TODO: write the conclusions as a team once the website is published.
