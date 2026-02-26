class Voo {
    constructor(codigo, origem, destino, horario) {
        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
        this.status = "No Solo";
        this.horario = horario;
        this.altitude = 0;

        this.atualizarTela();
    }

    atualizarTela() {
        document.getElementById("codigo").textContent = this.codigo;
        document.getElementById("origem").textContent = this.origem;
        document.getElementById("destino").textContent = this.destino;
        document.getElementById("status").textContent = this.status;
        document.getElementById("horario").textContent = this.horario;
        document.getElementById("altitude").textContent = this.altitude;

        const imagem = document.getElementById("imagemAviao");

       if (this.status === "Em Voo") {
    imagem.classList.add("no-ar");
    imagem.classList.remove("no-solo");

    // Faz o avião subir conforme a altitude
    imagem.style.transform = `translateY(-${this.altitude / 20}px)`;
} else {
    imagem.classList.remove("no-ar");
    imagem.classList.add("no-solo");

    // Volta para o chão
    imagem.style.transform = "translateY(0px)";
} }

    decolar() {
        this.status = "Em Voo";
        console.log(`Voo ${this.codigo} decolou com sucesso!`);
        this.atualizarTela();
    }

    pousar() {
        this.status = "No Solo";
        this.altitude = 0;
        console.log(`Voo ${this.codigo} pousou com segurança!`);
        this.atualizarTela();
    }

    atualizarStatus(novoStatus) {
        this.status = novoStatus;
        console.log(`Status atualizado para: ${novoStatus}`);
        this.atualizarTela();
    }

    ganharAltitude() {
        if (this.status === "Em Voo") {
            this.altitude += 1000;
            console.log(`Altitude atual: ${this.altitude} metros`);
            this.atualizarTela();
        } else {
            alert("O avião precisa decolar primeiro!");
        }
    }
}


const voo = new Voo("101", "São Paulo", "Rio de Janeiro", "14:30");

const statusElemento = document.getElementById("status");

if (this.status === "Em Voo") {
    statusElemento.style.color = "green";
} else {
    statusElemento.style.color = "red";
}