const fs = require('fs');
const alumnosRepository = require('../repositories/alumnosRepository');

exports.procesarCSV = async (filePath, idMateria) => {
    return new Promise(async (resolve, reject) => {
        try {
            const contenido = fs.readFileSync(filePath, 'utf8');
            const lineas = contenido.split(/\r?\n/);
            const lista = [];

            for (let i = 1; i < lineas.length; i++) {
                const linea = lineas[i].trim();
                if (!linea) continue; 

                const separador = linea.includes(';') ? ';' : ',';
                const columnas = linea.split(separador);

                let matricula = columnas[0] ? String(columnas[0]) : '';
                let nombre = columnas[1] ? String(columnas[1]) : '';

                // 🛡️ EL ESCUDO: Cortamos el texto exactamente al límite de la Base de Datos
                matricula = matricula.trim().substring(0, 50);
                nombre = nombre.trim().substring(0, 200);

                if (matricula && nombre) {
                    lista.push({
                        matricula: matricula,
                        nombre: nombre
                    });
                }
            }

            if (lista.length > 0) {
                await alumnosRepository.cargarMasivo(lista, idMateria);
            }
            resolve(lista.length);

        } catch (error) {
            reject(error);
        }
    });
};