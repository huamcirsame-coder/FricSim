document.addEventListener("DOMContentLoaded", () => {
    const masa = document.getElementById("masa");
    const masaRange = document.getElementById("masaRange");

    const angulo = document.getElementById("angulo");
    const anguloRange = document.getElementById("anguloRange");

    const mu = document.getElementById("mu");
    const muRange = document.getElementById("muRange");

    const muK = document.getElementById("muK");
    const muKRange = document.getElementById("muKRange");

    const planeta = document.getElementById("planeta");
    const superficie = document.getElementById("superficie");
    const objeto = document.getElementById("objeto");
    const modoObjetivo = document.getElementById("modoObjetivo");

    const plano = document.getElementById("plano");
    const objetoVisual = document.getElementById("objetoVisual");
    const objetoContenedor = document.getElementById("objetoContenedor");
    const objetoIncognitaBadge = document.getElementById("objetoIncognitaBadge");
    const chipSuperficieEscena = document.getElementById("chipSuperficieEscena");
    const escenario = document.querySelector(".escenario");

    const aguja = document.getElementById("aguja");
    const anguloDisplay = document.getElementById("anguloDisplay");
    const etiquetaExperimento = document.getElementById("etiquetaExperimento");

    const estadoTexto = document.getElementById("estadoTexto");
    const estadoDetalle = document.getElementById("estadoDetalle");
    const indicadorColor = document.getElementById("indicadorColor");

    const nivelRiesgo = document.getElementById("nivelRiesgo");
    const riesgoTexto = document.getElementById("riesgoTexto");

    const pesoTxt = document.getElementById("peso");
    const normalTxt = document.getElementById("normal");
    const paralelaTxt = document.getElementById("paralela");
    const friccionTxt = document.getElementById("friccion");
    const anguloCriticoTxt = document.getElementById("anguloCritico");
    const muExperimentalTxt = document.getElementById("muExperimental");
    const aceleracionTxt = document.getElementById("aceleracion");
    const velocidadTxt = document.getElementById("velocidadTxt");
    const cronometroTxt = document.getElementById("cronometro");

    const ecuacionFpValores = document.getElementById("ecuacionFpValores");
    const ecuacionFfValores = document.getElementById("ecuacionFfValores");
    const ecuacionAcValores = document.getElementById("ecuacionAcValores");
    const ecuacionAValores = document.getElementById("ecuacionAValores");

    const tablaComparativa = document.getElementById("tablaComparativa");
    const thetaMedido = document.getElementById("thetaMedido");
    const muMedido = document.getElementById("muMedido");
    const errorMedido = document.getElementById("errorMedido");

    const iniciar = document.getElementById("iniciar");
    const pausar = document.getElementById("pausar");
    const btnRegistrarMedicion = document.getElementById("btnRegistrarMedicion");
    const reiniciarDeslizamiento = document.getElementById("reiniciarDeslizamiento");
    const reiniciar = document.getElementById("reiniciar");

    const btnSol = document.getElementById("btnSol");
    const btnLluvia = document.getElementById("btnLluvia");
    const btnNieve = document.getElementById("btnNieve");

    const btnDescargarCSV = document.getElementById("btnDescargarCSV");
    const btnDescargarPNG = document.getElementById("btnDescargarPNG");
    const btnLimpiarTabla = document.getElementById("btnLimpiarTabla");

    const btnUsuario = document.getElementById("btnUsuario");
    const btnInfo = document.getElementById("btnInfo");
    const btnCopa = document.getElementById("btnCopa");
    const btnConfig = document.getElementById("btnConfig");

    const modalLogin = document.getElementById("modalLogin");
    const modalInfo = document.getElementById("modalInfo");
    const modalCopa = document.getElementById("modalCopa");
    const modalConfig = document.getElementById("modalConfig");

    const cerrarInfo = document.getElementById("cerrarInfo");
    const cerrarCopa = document.getElementById("cerrarCopa");
    const cerrarConfig = document.getElementById("cerrarConfig");

    const btnIniciarSesion = document.getElementById("btnIniciarSesion");
    const txtCorreo = document.getElementById("txtCorreo");
    const txtPassword = document.getElementById("txtPassword");

    const btnAplicarConfig = document.getElementById("btnAplicarConfig");
    const chkEfectos = document.getElementById("chkEfectos");

    const textoReto = document.getElementById("textoReto");
    const respuestaUsuario = document.getElementById("respuestaUsuario");
    const unidadReto = document.getElementById("unidadReto");
    const btnVerificarReto = document.getElementById("btnVerificarReto");
    const feedbackReto = document.getElementById("feedbackReto");
    const puntosActuales = document.getElementById("puntosActuales");
    const historialRetos = document.getElementById("historialRetos");

    let g = 9.81;
    let m = 50;
    let theta = 0;

    let muS = 0.45;
    let muCinetico = 0.35;

    let factorClima = 1.0;
    let tipoClimaActual = "sol";

    let velocidad = 0;
    let tiempoFisico = 0;
    let distancia = 0;
    let aceleracionActual = 0;

    let simulando = false;
    let animacion = null;

    const DT = 0.03;
    let despX = 0;

    let mediciones = [];
    let thetaCriticoMedido = null;
    let muSExperimental = null;
    let errorExperimental = null;

    let simulacionRealizada = false;
    let medicionRealizada = false;

    let puntos = 0;
    let respuestaCorrectaReto = 0;
    let tipoRetoActual = "theta";

    const imagenesObjetos = {
        caja: "assets/caja.png",
        persona: "assets/persona.png",
        barril: "assets/barril.png",
        bicicleta: "assets/bicicleta.png",
        auto: "assets/auto.png",
        incognita: "assets/objeto incógnita.png"
    };

    const masasPorDefecto = {
        caja: 50,
        persona: 70,
        barril: 80,
        bicicleta: 15,
        auto: 1200,
        incognita: 45
    };

    const texturasSuperficies = {
        asfalto: "assets/asfalto.jpg",
        cesped: "assets/cesped.jpg",
        arena: "assets/arena.jpg",
        hielo: "assets/hielo.jpg",
        madera: "assets/madera.jpg"
    };

    const fondosClima = {
        sol: "assets/fondo-montañas.jpg",
        lluvia: "assets/fondo-lluvia.jpg",
        nieve: "assets/fondo-nieve.jpg"
    };

    const nombresSuperficie = {
        asfalto: "Asfalto seco",
        cesped: "Césped",
        arena: "Arena",
        hielo: "Hielo",
        madera: "Madera"
    };

    function rad(grados) {
        return grados * Math.PI / 180;
    }

    function deg(radianes) {
        return radianes * 180 / Math.PI;
    }

    function clamp(valor, min, max) {
        return Math.max(min, Math.min(max, valor));
    }

    function numeroSeguro(valor, defecto) {
        const n = parseFloat(valor);
        return Number.isFinite(n) ? n : defecto;
    }

    function tanGrados(grados) {
        return Math.tan(rad(grados));
    }

    function calcularErrorPorcentual(valorExperimental, valorTeorico) {
        if (valorTeorico === 0) return 0;
        return Math.abs((valorExperimental - valorTeorico) / valorTeorico) * 100;
    }

    function obtenerDatosSuperficie() {
        const opcion = superficie.options[superficie.selectedIndex];

        const muBase = numeroSeguro(opcion.dataset.mus, 0.45);
        const muKBase = numeroSeguro(opcion.dataset.muk, 0.35);

        return {
            nombre: nombresSuperficie[superficie.value] || opcion.textContent.trim(),
            muS: clamp(muBase * factorClima, 0.01, 2),
            muK: clamp(muKBase * factorClima, 0, 2)
        };
    }

    function datosLiberados() {
        return modoObjetivo.value === "libre" || simulacionRealizada || medicionRealizada;
    }

    function normalizarTextoDeSuperficies() {
        Array.from(superficie.options).forEach((opcion) => {
            const nombre = nombresSuperficie[opcion.value] || opcion.textContent;
            opcion.textContent = nombre;
        });
    }

    function actualizarChipSuperficie() {
        if (!chipSuperficieEscena) return;

        const datos = obtenerDatosSuperficie();
        chipSuperficieEscena.textContent = `Superficie: ${datos.nombre}`;
    }

    function actualizarTexturaPlano() {
        const valor = superficie.value;

        if (texturasSuperficies[valor] && plano) {
            plano.style.backgroundImage = `url("${texturasSuperficies[valor]}")`;
            plano.style.backgroundSize = "cover";
            plano.style.backgroundPosition = "center";
            plano.style.backgroundRepeat = "repeat";
            plano.dataset.superficie = valor;
        }
    }

    function cargarImagenConRespaldo(img, rutas, indice = 0) {
        if (!img || indice >= rutas.length) return;

        img.onerror = () => {
            cargarImagenConRespaldo(img, rutas, indice + 1);
        };

        img.src = rutas[indice];
    }

    function actualizarObjetoVisual() {
        const tipo = objeto.value;

        if (!objetoVisual) return;

        if (tipo === "incognita") {
            objetoVisual.alt = "Masa incógnita";

            if (objetoIncognitaBadge) {
                objetoIncognitaBadge.style.display = "flex";
            }

            cargarImagenConRespaldo(objetoVisual, [
                "assets/objeto incógnita.png",
                "assets/objeto%20incógnita.png",
                "assets/objeto%20inc%C3%B3gnita.png",
                "assets/incognita.png",
                "assets/caja.png"
            ]);
        } else {
            objetoVisual.alt = `Objeto ${tipo}`;

            if (objetoIncognitaBadge) {
                objetoIncognitaBadge.style.display = "none";
            }

            cargarImagenConRespaldo(objetoVisual, [
                imagenesObjetos[tipo] || "assets/caja.png",
                "assets/caja.png"
            ]);
        }
    }

    function ocultarOMostrarTarjetasMu() {
        const cardMuS = mu ? mu.closest(".card") : null;
        const cardMuK = muK ? muK.closest(".card") : null;

        if (modoObjetivo.value === "hallarMu") {
            if (cardMuS) cardMuS.style.display = "none";
            if (cardMuK) cardMuK.style.display = "none";
        } else {
            if (cardMuS) cardMuS.style.display = "";
            if (cardMuK) cardMuK.style.display = "";
        }
    }

    function ponerPanelEnEspera() {
        if (pesoTxt) pesoTxt.textContent = "Por calcular";
        if (normalTxt) normalTxt.textContent = "Por calcular";
        if (paralelaTxt) paralelaTxt.textContent = "Por calcular";
        if (friccionTxt) friccionTxt.textContent = "Por calcular";
        if (anguloCriticoTxt) anguloCriticoTxt.textContent = "No revelado";
        if (muExperimentalTxt) muExperimentalTxt.textContent = "Sin registrar";
        if (aceleracionTxt) aceleracionTxt.textContent = "0.00 m/s²";
        if (velocidadTxt) velocidadTxt.textContent = "0.00 m/s";
        if (cronometroTxt) cronometroTxt.textContent = "0.00 s";

        if (ecuacionFpValores) ecuacionFpValores.textContent = "Ejecuta la simulación para ver el cálculo.";
        if (ecuacionFfValores) ecuacionFfValores.textContent = "Ejecuta la simulación para ver el cálculo.";
        if (ecuacionAcValores) ecuacionAcValores.textContent = "Registra el inicio del deslizamiento para hallar θc y μs.";
        if (ecuacionAValores) ecuacionAValores.textContent = "Se calculará solo cuando el objeto deslice.";
    }

    function limpiarGraficoVisual() {
        if (!graficoFriccion) return;

        const labels = [];
        for (let a = 0; a <= 90; a += 15) {
            labels.push("");
        }

        graficoFriccion.data.labels = labels;
        graficoFriccion.data.datasets.forEach((dataset) => {
            dataset.data = [];
        });

        graficoFriccion.update();
    }

    let audioCtx = null;
    let sonidoRoceOsc = null;
    let sonidoRoceGain = null;

    function obtenerAudioCtx() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }

        return audioCtx;
    }

    function playSound(tipo) {
        if (chkEfectos && !chkEfectos.checked) return;

        try {
            const ctx = obtenerAudioCtx();
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();

            osc.connect(gainNode);
            gainNode.connect(ctx.destination);

            if (tipo === "click") {
                osc.type = "sine";
                osc.frequency.setValueAtTime(600, ctx.currentTime);
                gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
                osc.start();
                osc.stop(ctx.currentTime + 0.05);
            }

            if (tipo === "alarma") {
                osc.type = "sawtooth";
                osc.frequency.setValueAtTime(880, ctx.currentTime);
                gainNode.gain.setValueAtTime(0.06, ctx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
                osc.start();
                osc.stop(ctx.currentTime + 0.15);
            }

            if (tipo === "reinicio") {
                osc.type = "triangle";
                osc.frequency.setValueAtTime(420, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(820, ctx.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
                osc.start();
                osc.stop(ctx.currentTime + 0.2);
            }
        } catch (error) {
            console.warn("Audio no disponible:", error);
        }
    }

    function iniciarSonidoRoce() {
        if (chkEfectos && !chkEfectos.checked) return;
        if (sonidoRoceOsc) return;

        try {
            const ctx = obtenerAudioCtx();

            sonidoRoceOsc = ctx.createOscillator();
            sonidoRoceGain = ctx.createGain();

            if (tipoClimaActual === "sol") {
                sonidoRoceOsc.type = "triangle";
                sonidoRoceOsc.frequency.setValueAtTime(95, ctx.currentTime);
                sonidoRoceGain.gain.setValueAtTime(0.04, ctx.currentTime);
            }

            if (tipoClimaActual === "lluvia") {
                sonidoRoceOsc.type = "sine";
                sonidoRoceOsc.frequency.setValueAtTime(150, ctx.currentTime);
                sonidoRoceGain.gain.setValueAtTime(0.05, ctx.currentTime);
            }

            if (tipoClimaActual === "nieve") {
                sonidoRoceOsc.type = "sawtooth";
                sonidoRoceOsc.frequency.setValueAtTime(60, ctx.currentTime);
                sonidoRoceGain.gain.setValueAtTime(0.03, ctx.currentTime);
            }

            sonidoRoceOsc.connect(sonidoRoceGain);
            sonidoRoceGain.connect(ctx.destination);
            sonidoRoceOsc.start();
        } catch (error) {
            console.warn("No se pudo iniciar sonido de roce:", error);
        }
    }

    function detenerSonidoRoce() {
        if (sonidoRoceOsc) {
            try {
                sonidoRoceOsc.stop();
            } catch (error) {
                console.warn(error);
            }
        }

        sonidoRoceOsc = null;
        sonidoRoceGain = null;
    }

    const ctxGrafico = document.getElementById("grafico").getContext("2d");

    const graficoFriccion = new Chart(ctxGrafico, {
        type: "line",
        data: {
            labels: [],
            datasets: [
                {
                    label: "Fp = mg·sen(θ)",
                    data: [],
                    borderColor: "#ba68c8",
                    backgroundColor: "#ba68c8",
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.25
                },
                {
                    label: "Ff máx. = μs·N",
                    data: [],
                    borderColor: "#00e676",
                    backgroundColor: "#00e676",
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: false,
                    tension: 0.25
                },
                {
                    label: "Inclinación actual",
                    data: [],
                    borderColor: "#ffb300",
                    backgroundColor: "#ffb300",
                    pointRadius: 5,
                    showLine: false
                },
                {
                    label: "Ángulo crítico",
                    data: [],
                    borderColor: "#e53935",
                    backgroundColor: "#e53935",
                    pointRadius: 6,
                    showLine: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: "#ffffff",
                        boxWidth: 12,
                        font: {
                            size: 10
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        title: function (context) {
                            if (modoObjetivo.value === "hallarMu" && !medicionRealizada) {
                                return "Inclinación oculta";
                            }
                            return context[0].label;
                        },
                        label: function (context) {
                            return `${context.dataset.label}: ${context.parsed.y.toFixed(2)} N`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: "rgba(255,255,255,0.05)"
                    },
                    ticks: {
                        color: "#ffffff",
                        maxRotation: 60,
                        minRotation: 60,
                        callback: function (value) {
                            if (modoObjetivo.value === "hallarMu" && !medicionRealizada) {
                                return "";
                            }
                            return this.getLabelForValue(value);
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: "rgba(255,255,255,0.05)"
                    },
                    ticks: {
                        color: "#ffffff"
                    }
                }
            }
        }
    });

    function actualizarGrafico(W, muSActual, thetaActual, thetaCritico) {
        const labels = [];
        const dataFp = [];
        const dataFfMax = [];
        const dataActual = [];
        const dataCritico = [];

        const thetaActualRedondeado = Math.round(thetaActual / 2) * 2;
        const thetaCriticoRedondeado = Math.round(thetaCritico / 2) * 2;

        for (let a = 0; a <= 90; a += 2) {
            const r = rad(a);
            const fp = W * Math.sin(r);
            const n = W * Math.cos(r);
            const ffMax = muSActual * n;

            labels.push(`${a}°`);
            dataFp.push(fp);
            dataFfMax.push(ffMax);

            dataActual.push(a === thetaActualRedondeado ? fp : null);

            if (medicionRealizada || modoObjetivo.value === "libre") {
                dataCritico.push(a === thetaCriticoRedondeado ? fp : null);
            } else {
                dataCritico.push(null);
            }
        }

        graficoFriccion.data.labels = labels;
        graficoFriccion.data.datasets[0].data = dataFp;
        graficoFriccion.data.datasets[1].data = dataFfMax;
        graficoFriccion.data.datasets[2].data = dataActual;
        graficoFriccion.data.datasets[3].data = dataCritico;

        graficoFriccion.update();
    }

    function actualizarMuDesdeSuperficie() {
        const datos = obtenerDatosSuperficie();

        mu.value = datos.muS.toFixed(2);
        muRange.value = datos.muS.toFixed(2);

        muK.value = datos.muK.toFixed(2);
        muKRange.value = datos.muK.toFixed(2);
    }

    function obtenerValores() {
        g = numeroSeguro(planeta.value, 9.81);
        m = clamp(numeroSeguro(masa.value, 50), 0.1, 2000);
        theta = clamp(numeroSeguro(angulo.value, 0), 0, 90);

        if (modoObjetivo.value === "hallarMu") {
            actualizarMuDesdeSuperficie();
            mu.disabled = true;
            muRange.disabled = true;
        } else {
            mu.disabled = false;
            muRange.disabled = false;
        }

        muS = clamp(numeroSeguro(mu.value, 0.45), 0.01, 2);
        muCinetico = clamp(numeroSeguro(muK.value, 0.35), 0, 2);

        if (muCinetico >= muS) {
            muCinetico = muS * 0.8;
            muK.value = muCinetico.toFixed(2);
            muKRange.value = muCinetico.toFixed(2);
        }

        masa.value = m;
        masaRange.value = m;

        angulo.value = theta;
        anguloRange.value = theta;

        mu.value = muS.toFixed(2);
        muRange.value = muS.toFixed(2);
    }

    function calcularFisica() {
        obtenerValores();

        const r = rad(theta);

        const W = m * g;
        const N = W * Math.cos(r);
        const Fp = W * Math.sin(r);

        const FfMax = muS * N;
        const Fk = muCinetico * N;

        const thetaCritico = deg(Math.atan(muS));

        let estado = "ESTABLE";
        let estadoCSS = "estable";
        let detalle = "El objeto permanece en reposo.";
        let aceleracion = 0;
        let friccionActual = Fp;

        const margenCritico = 0.5;

        if (theta < thetaCritico - margenCritico) {
            estado = "ESTABLE";
            estadoCSS = "estable";
            detalle = "El objeto permanece en reposo.";
            aceleracion = 0;
            friccionActual = Fp;
        } else if (theta <= thetaCritico + margenCritico) {
            estado = "CRÍTICO";
            estadoCSS = "critico";
            detalle = "El objeto está cerca de iniciar el deslizamiento.";
            aceleracion = 0;
            friccionActual = FfMax;
        } else {
            estado = "DESLIZANDO";
            estadoCSS = "desliza";
            detalle = "El objeto empezó a deslizar; ya actúa la fricción cinética.";
            aceleracion = Math.max(0, g * (Math.sin(r) - muCinetico * Math.cos(r)));
            friccionActual = Fk;
        }

        return {
            W,
            N,
            Fp,
            FfMax,
            Fk,
            friccionActual,
            thetaCritico,
            aceleracion,
            estado,
            estadoCSS,
            detalle
        };
    }

    function actualizarInterfaz(registrarAutomatico = false) {
        const fisica = calcularFisica();
        aceleracionActual = fisica.aceleracion;

        if (estadoTexto) estadoTexto.textContent = fisica.estado;
        if (estadoDetalle) estadoDetalle.textContent = fisica.detalle;
        if (indicadorColor) indicadorColor.className = fisica.estadoCSS;

        if (anguloDisplay) {
            if (modoObjetivo.value === "libre") {
                anguloDisplay.textContent = `${theta.toFixed(1)}°`;
            } else if (medicionRealizada && thetaCriticoMedido !== null) {
                anguloDisplay.textContent = "θc registrado";
            } else {
                anguloDisplay.textContent = "θ oculto";
            }
        }

        if (plano) plano.style.transform = `rotate(${-theta}deg)`;
        if (aguja) aguja.style.transform = `rotate(${theta - 45}deg)`;

        const riesgo = clamp((theta / fisica.thetaCritico) * 100, 0, 100);
        if (nivelRiesgo) nivelRiesgo.style.left = `${riesgo}%`;
        if (riesgoTexto) riesgoTexto.textContent = `${riesgo.toFixed(0)}%`;

        if (etiquetaExperimento) {
            if (modoObjetivo.value === "hallarMu") {
                if (!datosLiberados()) {
                    etiquetaExperimento.textContent = "Mueve la inclinación hasta observar el inicio del deslizamiento.";
                } else if (fisica.estado === "ESTABLE") {
                    etiquetaExperimento.textContent = "Prueba aumentando la inclinación hasta llegar al deslizamiento.";
                } else if (fisica.estado === "CRÍTICO") {
                    etiquetaExperimento.textContent = "Punto crítico observado: registra la medición para calcular μs.";
                } else {
                    etiquetaExperimento.textContent = "El objeto ya desliza. Registra la medición para obtener μs experimental.";
                }
            } else {
                etiquetaExperimento.textContent = "Simulación libre: modifica μs, μk, masa, gravedad y ángulo.";
            }
        }

        actualizarVectores(fisica);

        if (!datosLiberados()) {
            ponerPanelEnEspera();
            limpiarGraficoVisual();
        } else {
            if (pesoTxt) pesoTxt.textContent = `${fisica.W.toFixed(1)} N`;
            if (normalTxt) normalTxt.textContent = `${fisica.N.toFixed(1)} N`;
            if (paralelaTxt) paralelaTxt.textContent = `${fisica.Fp.toFixed(1)} N`;
            if (friccionTxt) friccionTxt.textContent = `${fisica.FfMax.toFixed(1)} N`;
            if (aceleracionTxt) aceleracionTxt.textContent = `${fisica.aceleracion.toFixed(2)} m/s²`;
            if (velocidadTxt) velocidadTxt.textContent = `${velocidad.toFixed(2)} m/s`;

            if (medicionRealizada && thetaCriticoMedido !== null) {
                if (anguloCriticoTxt) anguloCriticoTxt.textContent = `${thetaCriticoMedido.toFixed(2)}°`;
                if (muExperimentalTxt) muExperimentalTxt.textContent = `${muSExperimental.toFixed(3)}`;
            } else if (modoObjetivo.value === "libre") {
                if (anguloCriticoTxt) anguloCriticoTxt.textContent = `${fisica.thetaCritico.toFixed(2)}°`;
                if (muExperimentalTxt) muExperimentalTxt.textContent = "Modo libre";
            } else {
                if (anguloCriticoTxt) anguloCriticoTxt.textContent = "No revelado";
                if (muExperimentalTxt) muExperimentalTxt.textContent = "Sin registrar";
            }

            actualizarEcuaciones(fisica);
            actualizarGrafico(fisica.W, muS, theta, fisica.thetaCritico);
        }

        actualizarResumenExperimental();

        if (registrarAutomatico) {
            registrarMedicion();
        }

        return fisica;
    }

    function actualizarVectores(fisica) {
        const vN = document.getElementById("vNormal");
        const vFriccion = document.getElementById("vFriccion");
        const vParalela = document.getElementById("vParalela");
        const vPeso = document.getElementById("vPeso");

        const maxFuerza = Math.max(fisica.W, fisica.N, fisica.Fp, fisica.FfMax, 10);

        if (vN) vN.style.height = `${(fisica.N / maxFuerza) * 85 + 20}px`;
        if (vFriccion) vFriccion.style.height = `${(fisica.friccionActual / maxFuerza) * 90 + 25}px`;
        if (vParalela) vParalela.style.height = `${(fisica.Fp / maxFuerza) * 90 + 25}px`;

        if (vPeso) {
            vPeso.style.height = `${(fisica.W / maxFuerza) * 70 + 20}px`;
            vPeso.style.transform = `rotate(${theta}deg)`;
        }
    }

    function actualizarEcuaciones(fisica) {
        if (ecuacionFpValores) {
            ecuacionFpValores.textContent =
                `Fp = ${m.toFixed(1)} × ${g.toFixed(2)} × sen(θ) = ${fisica.Fp.toFixed(2)} N`;
        }

        if (ecuacionFfValores) {
            ecuacionFfValores.textContent =
                `Ff máx. = μs × N = ${muS.toFixed(2)} × ${fisica.N.toFixed(2)} = ${fisica.FfMax.toFixed(2)} N`;
        }

        if (ecuacionAcValores) {
            if (medicionRealizada && thetaCriticoMedido !== null) {
                ecuacionAcValores.textContent =
                    `μs exp. = tan(θc) = tan(${thetaCriticoMedido.toFixed(2)}°) = ${muSExperimental.toFixed(3)}`;
            } else if (modoObjetivo.value === "libre") {
                ecuacionAcValores.textContent =
                    `θc = arctan(${muS.toFixed(2)}) = ${fisica.thetaCritico.toFixed(2)}°`;
            } else {
                ecuacionAcValores.textContent =
                    "Aún no registrado. Busca el inicio del deslizamiento y presiona “Registrar medición”.";
            }
        }

        if (ecuacionAValores) {
            if (fisica.estado === "DESLIZANDO") {
                ecuacionAValores.textContent =
                    `a = ${g.toFixed(2)}[sen(θ) - ${muCinetico.toFixed(2)}cos(θ)] = ${fisica.aceleracion.toFixed(2)} m/s²`;
            } else {
                ecuacionAValores.textContent = "a = 0, porque aún no hay deslizamiento.";
            }
        }
    }

    function registrarMedicion() {
        simulacionRealizada = true;
        medicionRealizada = true;

        const fisica = calcularFisica();

        const muPorAngulo = tanGrados(theta);
        const error = calcularErrorPorcentual(muPorAngulo, muS);

        const registro = {
            theta: theta,
            fp: fisica.Fp,
            ffMax: fisica.FfMax,
            muTan: muPorAngulo,
            estado: fisica.estado,
            error: error
        };

        mediciones.push(registro);

        if (mediciones.length > 40) {
            mediciones.shift();
        }

        if (fisica.estado === "CRÍTICO" || fisica.estado === "DESLIZANDO") {
            thetaCriticoMedido = theta;
            muSExperimental = muPorAngulo;
            errorExperimental = error;
        } else {
            alert("Medición registrada como prueba. Para hallar μs experimental, registra cuando el estado sea CRÍTICO o DESLIZANDO.");
        }

        renderizarTabla();
        actualizarResumenExperimental();
        actualizarInterfaz(false);
    }

    function renderizarTabla() {
        if (!tablaComparativa) return;

        if (mediciones.length === 0) {
            tablaComparativa.innerHTML = `
                <tr>
                    <td colspan="6" class="tabla-vacia">
                        Registra mediciones para comparar teoría y experimento.
                    </td>
                </tr>
            `;
            return;
        }

        tablaComparativa.innerHTML = "";

        mediciones.forEach((r) => {
            const fila = document.createElement("tr");

            if (r.estado === "CRÍTICO") fila.classList.add("fila-critica");
            if (r.estado === "DESLIZANDO") fila.classList.add("fila-desliza");

            let colorEstado = "#00e676";
            if (r.estado === "CRÍTICO") colorEstado = "#ffb300";
            if (r.estado === "DESLIZANDO") colorEstado = "#e53935";

            fila.innerHTML = `
                <td>${r.theta.toFixed(2)}</td>
                <td>${r.fp.toFixed(2)}</td>
                <td>${r.ffMax.toFixed(2)}</td>
                <td>${r.muTan.toFixed(3)}</td>
                <td style="color:${colorEstado}; font-weight:900;">${r.estado}</td>
                <td>${r.error.toFixed(2)}%</td>
            `;

            tablaComparativa.appendChild(fila);
        });

        const contenedor = tablaComparativa.parentElement;
        if (contenedor) contenedor.scrollTop = contenedor.scrollHeight;
    }

    function actualizarResumenExperimental() {
        if (thetaCriticoMedido === null) {
            if (thetaMedido) thetaMedido.textContent = "Sin registrar";
            if (muMedido) muMedido.textContent = "Sin registrar";
            if (errorMedido) errorMedido.textContent = "Sin registrar";

            if (muExperimentalTxt) muExperimentalTxt.textContent = "Sin registrar";
            return;
        }

        if (thetaMedido) thetaMedido.textContent = `${thetaCriticoMedido.toFixed(2)}°`;
        if (muMedido) muMedido.textContent = `${muSExperimental.toFixed(3)}`;
        if (errorMedido) errorMedido.textContent = `${errorExperimental.toFixed(2)}%`;
        if (muExperimentalTxt) muExperimentalTxt.textContent = `${muSExperimental.toFixed(3)}`;
    }

    function limpiarTabla() {
        mediciones = [];
        thetaCriticoMedido = null;
        muSExperimental = null;
        errorExperimental = null;
        medicionRealizada = false;

        renderizarTabla();
        actualizarResumenExperimental();
        actualizarInterfaz(false);
    }

    function descargarCSV() {
        if (mediciones.length === 0) {
            alert("Primero registra una medición.");
            return;
        }

        let csv = "data:text/csv;charset=utf-8,";
        csv += "Angulo critico (°),Fp (N),Ff max (N),Mu = tan(theta),Estado,Error (%)\n";

        mediciones.forEach((r) => {
            csv += `${r.theta.toFixed(2)},${r.fp.toFixed(2)},${r.ffMax.toFixed(2)},${r.muTan.toFixed(3)},${r.estado},${r.error.toFixed(2)}\n`;
        });

        const link = document.createElement("a");
        link.href = encodeURI(csv);
        link.download = `registro_friccion_${superficie.value}_${objeto.value}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function descargarGrafico() {
        const link = document.createElement("a");
        link.href = graficoFriccion.toBase64Image();
        link.download = "grafico_friccion_plano_inclinado.png";
        link.click();
    }

    function obtenerPosicionInicialObjeto() {
        const longitudPlano = plano ? plano.getBoundingClientRect().width : 320;
        const anchoObjeto = objetoContenedor ? objetoContenedor.getBoundingClientRect().width : 95;

    // Coloca el objeto cerca del final superior de la rampa
    return Math.max(5, longitudPlano - anchoObjeto - 8);
    }

    function resetObjetoPosicion() {
        despX = obtenerPosicionInicialObjeto();

        if (objetoContenedor) {
            objetoContenedor.style.transform = `translateX(${despX}px)`;
        }
    }

    function resetMovimiento(ocultarResultados = true) {
        clearInterval(animacion);
        simulando = false;
        velocidad = 0;
        tiempoFisico = 0;
        distancia = 0;
        aceleracionActual = 0;

        if (ocultarResultados) {
            simulacionRealizada = false;
            medicionRealizada = false;
            thetaCriticoMedido = null;
            muSExperimental = null;
            errorExperimental = null;
        }

        if (cronometroTxt) cronometroTxt.textContent = "0.00 s";
        if (velocidadTxt) velocidadTxt.textContent = "0.00 m/s";
        if (aceleracionTxt) aceleracionTxt.textContent = "0.00 m/s²";

        detenerSonidoRoce();
        resetObjetoPosicion();
    }

    function iniciarDeslizamiento() {
        simulacionRealizada = true;

        const fisica = actualizarInterfaz(false);

        if (simulando) return;

        if (fisica.aceleracion <= 0) {
            alert("Aún no se produce deslizamiento. Aumenta la inclinación y vuelve a intentar.");
            actualizarInterfaz(false);
            return;
        }

        simulando = true;
        iniciarSonidoRoce();
        playSound("alarma");

        animacion = setInterval(() => {
            const datos = calcularFisica();

            aceleracionActual = datos.aceleracion;
            velocidad += aceleracionActual * DT;
            distancia += velocidad * DT;
            tiempoFisico += DT;

            if (cronometroTxt) cronometroTxt.textContent = `${tiempoFisico.toFixed(2)} s`;
            if (velocidadTxt) velocidadTxt.textContent = `${velocidad.toFixed(2)} m/s`;
            if (aceleracionTxt) aceleracionTxt.textContent = `${aceleracionActual.toFixed(2)} m/s²`;

            const cambioPixeles = velocidad * DT * 12;
            despX -= cambioPixeles;

            if (despX <= 5) {
                despX = 5;
                clearInterval(animacion);
                simulando = false;
                detenerSonidoRoce();
            }

            if (objetoContenedor) {
                objetoContenedor.style.transform = `translateX(${despX}px)`;
            }

            actualizarInterfaz(false);
        }, 30);
    }

    function pausarSimulacion() {
        clearInterval(animacion);
        simulando = false;
        detenerSonidoRoce();
    }

    function reiniciarDeslizamientoSolo() {
        resetMovimiento(true);
        playSound("reinicio");
        actualizarInterfaz(false);
    }

    function reiniciarTodo() {
        resetMovimiento(true);
        limpiarTabla();

        factorClima = 1.0;
        tipoClimaActual = "sol";

        planeta.value = "9.81";
        superficie.value = "asfalto";
        objeto.value = "caja";
        modoObjetivo.value = "hallarMu";

        masa.value = "50";
        masaRange.value = "50";

        angulo.value = "0";
        anguloRange.value = "0";

        actualizarMuDesdeSuperficie();
        actualizarChipSuperficie();
        actualizarTexturaPlano();
        actualizarObjetoVisual();
        ocultarOMostrarTarjetasMu();

        if (escenario) {
            escenario.style.backgroundImage = `url("${fondosClima.sol}")`;
        }

        [btnSol, btnLluvia, btnNieve].forEach((btn) => {
            if (btn) btn.classList.remove("active");
        });
        if (btnSol) btnSol.classList.add("active");

        configurarModo();
        actualizarInterfaz(false);
        playSound("reinicio");
    }

    function configurarModo() {
        if (modoObjetivo.value === "hallarMu") {
            actualizarMuDesdeSuperficie();
            ocultarOMostrarTarjetasMu();

            if (mu) mu.disabled = true;
            if (muRange) muRange.disabled = true;

            if (etiquetaExperimento) {
                etiquetaExperimento.textContent =
                    "Mueve la inclinación hasta observar el inicio del deslizamiento.";
            }

            simulacionRealizada = false;
            medicionRealizada = false;
        } else {
            ocultarOMostrarTarjetasMu();

            if (mu) mu.disabled = false;
            if (muRange) muRange.disabled = false;

            if (etiquetaExperimento) {
                etiquetaExperimento.textContent =
                    "Simulación libre: modifica μs, μk, masa, gravedad y ángulo.";
            }

            simulacionRealizada = true;
        }

        resetMovimiento(modoObjetivo.value === "hallarMu");
        limpiarTabla();
        actualizarInterfaz(false);
    }

    function vincularInputRange(input, range, callback) {
        if (!input || !range) return;

        input.addEventListener("input", () => {
            range.value = input.value;
            callback();
        });

        range.addEventListener("input", () => {
            input.value = range.value;
            callback();
        });
    }

    vincularInputRange(masa, masaRange, () => {
        actualizarInterfaz(false);
    });

    vincularInputRange(angulo, anguloRange, () => {
        actualizarInterfaz(false);
    });

    vincularInputRange(mu, muRange, () => {
        if (modoObjetivo.value === "libre") {
            resetMovimiento(false);
            limpiarTabla();
            actualizarInterfaz(false);
        }
    });

    vincularInputRange(muK, muKRange, () => {
        resetMovimiento(false);
        actualizarInterfaz(false);
    });

    planeta.addEventListener("change", () => {
        actualizarInterfaz(false);
    });

    modoObjetivo.addEventListener("change", configurarModo);

    superficie.addEventListener("change", () => {
        actualizarMuDesdeSuperficie();
        actualizarChipSuperficie();
        actualizarTexturaPlano();

        resetMovimiento(true);
        limpiarTabla();
        actualizarInterfaz(false);
    });

    objeto.addEventListener("change", () => {
        const tipo = objeto.value;

        actualizarObjetoVisual();

        const masaNueva = masasPorDefecto[tipo] || 50;

        masa.value = masaNueva;
        masaRange.value = masaNueva;

        resetMovimiento(true);
        actualizarInterfaz(false);
    });

    function cambiarClima(botonActivo, fondo, factor, clima) {
        [btnSol, btnLluvia, btnNieve].forEach((btn) => {
            if (btn) btn.classList.remove("active");
        });

        if (botonActivo) botonActivo.classList.add("active");

        if (escenario) {
            escenario.style.backgroundImage = `url("${fondo}")`;
        }

        factorClima = factor;
        tipoClimaActual = clima;

        actualizarMuDesdeSuperficie();
        actualizarChipSuperficie();
        actualizarTexturaPlano();

        resetMovimiento(true);
        limpiarTabla();
        actualizarInterfaz(false);
    }

    btnSol.addEventListener("click", () => {
        cambiarClima(btnSol, fondosClima.sol, 1.0, "sol");
    });

    btnLluvia.addEventListener("click", () => {
        cambiarClima(btnLluvia, fondosClima.lluvia, 0.7, "lluvia");
    });

    btnNieve.addEventListener("click", () => {
        cambiarClima(btnNieve, fondosClima.nieve, 0.3, "nieve");
    });

    iniciar.addEventListener("click", iniciarDeslizamiento);
    pausar.addEventListener("click", pausarSimulacion);
    btnRegistrarMedicion.addEventListener("click", registrarMedicion);
    reiniciarDeslizamiento.addEventListener("click", reiniciarDeslizamientoSolo);
    reiniciar.addEventListener("click", reiniciarTodo);

    btnDescargarCSV.addEventListener("click", descargarCSV);
    btnDescargarPNG.addEventListener("click", descargarGrafico);
    btnLimpiarTabla.addEventListener("click", limpiarTabla);

    function abrirModal(modal) {
        if (!modal) return;
        modal.classList.add("modal-visible");
        modal.style.display = "flex";
        playSound("click");
    }

    function cerrarModal(modal) {
        if (!modal) return;
        modal.classList.remove("modal-visible");
        modal.style.display = "none";
    }

    btnUsuario.addEventListener("click", () => abrirModal(modalLogin));

    btnInfo.addEventListener("click", () => {
        abrirModal(modalInfo);

        if (window.MathJax) {
            MathJax.typesetPromise();
        }
    });

    btnConfig.addEventListener("click", () => abrirModal(modalConfig));

    btnCopa.addEventListener("click", () => {
        abrirModal(modalCopa);
        generarNuevoReto();
    });

    cerrarInfo.addEventListener("click", () => cerrarModal(modalInfo));
    cerrarConfig.addEventListener("click", () => cerrarModal(modalConfig));
    cerrarCopa.addEventListener("click", () => cerrarModal(modalCopa));

    btnAplicarConfig.addEventListener("click", () => {
        cerrarModal(modalConfig);
        playSound("click");
    });

    btnIniciarSesion.addEventListener("click", () => {
        const nombre = txtCorreo.value.trim();
        const carrera = txtPassword.value;

        if (nombre === "") {
            alert("Por favor, ingresa tu nombre para continuar.");
            return;
        }

        const headerSub = document.querySelector("header h2");

        if (headerSub) {
            headerSub.innerHTML =
                `<i class="fas fa-user-graduate" style="color:#00e676;"></i> ¡Hola, ${nombre}! Carrera: ${carrera}. Bienvenido al laboratorio.`;
        }

        btnIniciarSesion.innerHTML = "<i class='fas fa-spinner fa-spin'></i> Cargando entorno...";
        btnIniciarSesion.style.background = "#10a360";

        playSound("click");

        setTimeout(() => {
            cerrarModal(modalLogin);
            btnIniciarSesion.innerHTML = "Ingresar al simulador";
            btnIniciarSesion.style.background = "#2196f3";
        }, 900);
    });

    window.addEventListener("click", (e) => {
        if (e.target === modalInfo) cerrarModal(modalInfo);
        if (e.target === modalConfig) cerrarModal(modalConfig);
        if (e.target === modalCopa) cerrarModal(modalCopa);
    });

    function generarNuevoReto() {
        if (!textoReto || !unidadReto || !respuestaUsuario || !feedbackReto) return;

        respuestaUsuario.value = "";
        feedbackReto.className = "feedback-oculto";
        feedbackReto.textContent = "";

        const retos = ["theta", "mu", "fp"];
        tipoRetoActual = retos[Math.floor(Math.random() * retos.length)];

        if (tipoRetoActual === "theta") {
            const valoresMu = [0.10, 0.25, 0.35, 0.45, 0.60, 0.70];
            const valorMu = valoresMu[Math.floor(Math.random() * valoresMu.length)];

            respuestaCorrectaReto = deg(Math.atan(valorMu));
            unidadReto.textContent = "°";

            textoReto.innerHTML =
                `Una superficie tiene un coeficiente de fricción estática <b>μs = ${valorMu.toFixed(2)}</b>.<br><br>
                Calcula el <b>ángulo crítico θc</b> donde inicia el deslizamiento.`;
        }

        if (tipoRetoActual === "mu") {
            const valoresTheta = [10, 15, 20, 24, 30, 35];
            const valorTheta = valoresTheta[Math.floor(Math.random() * valoresTheta.length)];

            respuestaCorrectaReto = tanGrados(valorTheta);
            unidadReto.textContent = "μ";

            textoReto.innerHTML =
                `Un objeto empieza a deslizarse cuando el plano llega a <b>θc = ${valorTheta.toFixed(1)}°</b>.<br><br>
                Calcula el <b>coeficiente de fricción estática μs</b>.`;
        }

        if (tipoRetoActual === "fp") {
            const masaReto = Math.floor(Math.random() * 90) + 10;
            const thetaReto = Math.floor(Math.random() * 35) + 10;

            respuestaCorrectaReto = masaReto * 9.81 * Math.sin(rad(thetaReto));
            unidadReto.textContent = "N";

            textoReto.innerHTML =
                `Un cuerpo de <b>${masaReto} kg</b> está en una rampa de <b>${thetaReto}°</b> en la Tierra.<br><br>
                Calcula la <b>fuerza paralela Fp</b>.`;
        }
    }

    btnVerificarReto.addEventListener("click", () => {
        const valorUsuario = parseFloat(respuestaUsuario.value);

        if (!Number.isFinite(valorUsuario)) {
            feedbackReto.textContent = "⚠️ Escribe una respuesta numérica.";
            feedbackReto.className = "incorrecto";
            return;
        }

        let tolerancia = 0.5;

        if (tipoRetoActual === "mu") tolerancia = 0.03;
        if (tipoRetoActual === "fp") tolerancia = 1.0;

        const diferencia = Math.abs(valorUsuario - respuestaCorrectaReto);

        const historialVacio = historialRetos.querySelector(".historial-vacio");
        if (historialVacio) historialVacio.remove();

        const item = document.createElement("div");

        if (diferencia <= tolerancia) {
            puntos += 10;

            if (puntosActuales) puntosActuales.textContent = puntos;

            feedbackReto.textContent =
                `🎉 Correcto. Respuesta esperada: ${respuestaCorrectaReto.toFixed(tipoRetoActual === "mu" ? 3 : 2)} ${unidadReto.textContent}. +10 puntos.`;
            feedbackReto.className = "correcto";

            item.className = "item-historial log-correcto";
            item.innerHTML =
                `🟢 Correcto <span>${valorUsuario} ${unidadReto.textContent}</span>`;

            historialRetos.appendChild(item);

            setTimeout(generarNuevoReto, 1800);
        } else {
            feedbackReto.textContent =
                "❌ Casi. Revisa la fórmula y vuelve a intentar.";
            feedbackReto.className = "incorrecto";

            item.className = "item-historial log-incorrecto";
            item.innerHTML =
                `🔴 Intento <span>${valorUsuario} ${unidadReto.textContent}</span>`;

            historialRetos.appendChild(item);
        }

        historialRetos.scrollTop = historialRetos.scrollHeight;
    });

    function inicializar() {
        normalizarTextoDeSuperficies();
        actualizarMuDesdeSuperficie();
        actualizarChipSuperficie();
        actualizarTexturaPlano();
        actualizarObjetoVisual();
        ocultarOMostrarTarjetasMu();

        simulacionRealizada = false;
        medicionRealizada = false;

        if (escenario) {
            escenario.style.backgroundImage = `url("${fondosClima.sol}")`;
        }

        resetMovimiento(true);
        renderizarTabla();
        actualizarInterfaz(false);

        if (window.MathJax) {
            MathJax.typesetPromise();
        }
    }

    inicializar();
});