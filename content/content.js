export class ContentComponent extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const shadow = this.attachShadow({mode: 'open'});

        this.#agregarEstilos(shadow);
        this.#render(shadow);
    }

    #render(shadow) {
        shadow.innerHTML += `
        <section>
            <h2>Microfrontend Content</h2>
            <p>Este es el contenido del Microfrontend</p>
        </section>
        `
    }

    #agregarEstilos(shadow) {
        const link = document.createElement("link");
        link.setAttribute("rel", "stylesheet");
        link.setAttribute("href", "./content/content.css");
        shadow.appendChild(link);
    };
}