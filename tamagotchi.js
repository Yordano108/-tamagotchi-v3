class Tamagotchi {
    nombre;
    descripcion;
    imagen;
    #felicidad;
    #salud;
    #limpieza;
    #energia;
    #enVida;

    constructor(nombre, descripcion, imagen) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.imagen = imagen;

        this.#felicidad = Math.floor(Math.random() * 10) + 1;
        this.#salud = Math.floor(Math.random() * 10) + 1;
        this.#limpieza = Math.floor(Math.random() * 10) + 1;
        this.#energia = Math.floor(Math.random() * 10) + 1;
        this.#enVida = true;
    }

    get felicidad() {
        return this.#felicidad;
    }
    get salud() {
        return this.#salud;
    }
    get limpieza() {
        return this.#limpieza;
    }
    get energia() {
        return this.#energia;
    }
    get enVida() {
        return this.#enVida;
    }

    #limitar(valor) {
        return Math.max(0, Math.min(10, valor));
    }

    alimentar() {
        this.#energia = this.#limitar(this.#energia + 3);
        this.#felicidad = this.#limitar(this.#felicidad + 2);
        this.#limpieza = this.#limitar(this.#limpieza - 1);
    }

    duchar() {
        this.#salud = this.#limitar(this.#salud + 3);
        this.#limpieza = 10;
    }

    jugar() {
        this.#felicidad = this.#limitar(this.#felicidad + 2);
        this.#energia = this.#limitar(this.#energia - 2);
        this.#limpieza = this.#limitar(this.#limpieza - 2);
    }

    reprender() {
        this.#felicidad = this.#limitar(this.#felicidad - 3);
        this.#salud = this.#limitar(this.#salud - 2);
    }

    dormir() {
        this.#energia = this.#limitar(this.#energia + 5);
        this.#salud = this.#limitar(this.#salud + 2);
    }

    acariciar() {
        this.#felicidad = this.#limitar(this.#felicidad + 4);
    }

    restarVida() {
        this.#felicidad = this.#limitar(this.#felicidad - 1);
        this.#salud = this.#limitar(this.#salud - 1);
        this.#limpieza = this.#limitar(this.#limpieza - 1);
        this.#energia = this.#limitar(this.#energia - 1);
    }

    comprobarVida() {
        if (this.#salud <= 0 && this.#energia <= 0) {
            this.#enVida = false;
        }
    }
}
