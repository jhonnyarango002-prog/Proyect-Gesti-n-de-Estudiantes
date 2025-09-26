
        // Array para almacenar los estudiantes
        let estudiantes = [];
        let contadorId = 1;

        // Función para mostrar alertas
        function mostrarAlerta(mensaje, tipo) {
            const alertContainer = document.getElementById('alertContainer');
            const alerta = document.createElement('div');
            alerta.className = `alert alert-${tipo}`;
            alerta.textContent = mensaje;
            
            alertContainer.innerHTML = '';
            alertContainer.appendChild(alerta);
            
            // Remover la alerta después de 3 segundos
            setTimeout(() => {
                alerta.remove();
            }, 3000);
        }

        // Función para validar email
        function validarEmail(email) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
        }

        // Función para validar que el código sea único
        function validarCodigoUnico(codigo, idExcluir = null) {
            return !estudiantes.some(est => est.codigo === codigo && est.id !== idExcluir);
        }

        // Función para agregar estudiante
        function agregarEstudiante() {
            // Obtener valores del formulario
            const nombre = document.getElementById('nombre').value.trim();
            const apellido = document.getElementById('apellido').value.trim();
            const edad = parseInt(document.getElementById('edad').value);
            const codigo = document.getElementById('codigo').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const direccion = document.getElementById('direccion').value.trim();

            // Validaciones
            if (!nombre || !apellido || !edad || !codigo || !correo || !direccion) {
                mostrarAlerta('Por favor, completa todos los campos', 'error');
                return;
            }

            if (!validarEmail(correo)) {
                mostrarAlerta('Por favor, ingresa un correo válido', 'error');
                return;
            }

            if (!validarCodigoUnico(codigo)) {
                mostrarAlerta('El código ya existe, por favor usa uno diferente', 'error');
                return;
            }

            if (edad < 15 || edad > 100) {
                mostrarAlerta('La edad debe estar entre 15 y 100 años', 'error');
                return;
            }

            // Crear nuevo estudiante
            const nuevoEstudiante = {
                id: contadorId++,
                nombre: nombre,
                apellido: apellido,
                edad: edad,
                codigo: codigo,
                correo: correo,
                direccion: direccion
            };

            // Agregar al array
            estudiantes.push(nuevoEstudiante);

            // Limpiar formulario
            limpiarFormulario();

            // Actualizar tabla y estadísticas
            actualizarTabla();
            actualizarEstadisticas();

            mostrarAlerta('Estudiante agregado exitosamente', 'success');
        }

        // Función para limpiar el formulario
        function limpiarFormulario() {
            document.getElementById('nombre').value = '';
            document.getElementById('apellido').value = '';
            document.getElementById('edad').value = '';
            document.getElementById('codigo').value = '';
            document.getElementById('correo').value = '';
            document.getElementById('direccion').value = '';
        }

        // Función para actualizar la tabla
        function actualizarTabla() {
            const cuerpoTabla = document.getElementById('cuerpoTabla');
            cuerpoTabla.innerHTML = '';

            if (estudiantes.length === 0) {
                const fila = document.createElement('tr');
                fila.innerHTML = `
                    <td colspan="8" style="text-align: center; padding: 30px; color: #666;">
                        📭 No hay estudiantes registrados
                    </td>
                `;
                cuerpoTabla.appendChild(fila);
                return;
            }

            estudiantes.forEach(estudiante => {
                const fila = document.createElement('tr');
                fila.innerHTML = `
                    <td>${estudiante.id}</td>
                    <td>${estudiante.nombre}</td>
                    <td>${estudiante.apellido}</td>
                    <td>${estudiante.edad}</td>
                    <td>${estudiante.codigo}</td>
                    <td>${estudiante.correo}</td>
                    <td>${estudiante.direccion}</td>
                    <td>
                        <div class="actions">
                            <button class="btn btn-warning btn-sm" onclick="editarEstudiante(${estudiante.id})">
                                ✏️ Editar
                            </button>
                            <button class="btn btn-danger btn-sm" onclick="eliminarEstudiante(${estudiante.id})">
                                🗑️ Eliminar
                            </button>
                        </div>
                    </td>
                `;
                cuerpoTabla.appendChild(fila);
            });
        }

        // Función para editar estudiante
        function editarEstudiante(id) {
            const estudiante = estudiantes.find(est => est.id === id);
            if (!estudiante) return;

            // Mostrar formulario de edición
            document.getElementById('addForm').style.display = 'none';
            document.getElementById('editForm').style.display = 'block';

            // Llenar campos del formulario de edición
            document.getElementById('editId').value = estudiante.id;
            document.getElementById('editNombre').value = estudiante.nombre;
            document.getElementById('editApellido').value = estudiante.apellido;
            document.getElementById('editEdad').value = estudiante.edad;
            document.getElementById('editCodigo').value = estudiante.codigo;
            document.getElementById('editCorreo').value = estudiante.correo;
            document.getElementById('editDireccion').value = estudiante.direccion;

            // Scroll al formulario
            document.getElementById('editForm').scrollIntoView({behavior: 'smooth'});
        }

        // Función para actualizar estudiante
        function actualizarEstudiante() {
            const id = parseInt(document.getElementById('editId').value);
            const nombre = document.getElementById('editNombre').value.trim();
            const apellido = document.getElementById('editApellido').value.trim();
            const edad = parseInt(document.getElementById('editEdad').value);
            const codigo = document.getElementById('editCodigo').value.trim();
            const correo = document.getElementById('editCorreo').value.trim();
            const direccion = document.getElementById('editDireccion').value.trim();

            // Validaciones
            if (!nombre || !apellido || !edad || !codigo || !correo || !direccion) {
                mostrarAlerta('Por favor, completa todos los campos', 'error');
                return;
            }

            if (!validarEmail(correo)) {
                mostrarAlerta('Por favor, ingresa un correo válido', 'error');
                return;
            }

            if (!validarCodigoUnico(codigo, id)) {
                mostrarAlerta('El código ya existe, por favor usa uno diferente', 'error');
                return;
            }

            if (edad < 15 || edad > 100) {
                mostrarAlerta('La edad debe estar entre 15 y 100 años', 'error');
                return;
            }

            // Encontrar y actualizar estudiante
            const indice = estudiantes.findIndex(est => est.id === id);
            if (indice !== -1) {
                estudiantes[indice] = {
                    id: id,
                    nombre: nombre,
                    apellido: apellido,
                    edad: edad,
                    codigo: codigo,
                    correo: correo,
                    direccion: direccion
                };

                cancelarEdicion();
                actualizarTabla();
                actualizarEstadisticas();
                mostrarAlerta('Estudiante actualizado exitosamente', 'success');
            }
        }

        // Función para cancelar edición
        function cancelarEdicion() {
            document.getElementById('editForm').style.display = 'none';
            document.getElementById('addForm').style.display = 'block';
        }

        // Función para eliminar estudiante
        function eliminarEstudiante(id) {
            if (confirm('¿Estás seguro de que deseas eliminar este estudiante?')) {
                estudiantes = estudiantes.filter(est => est.id !== id);
                actualizarTabla();
                actualizarEstadisticas();
                mostrarAlerta('Estudiante eliminado exitosamente', 'success');
            }
        }

        // Función para actualizar estadísticas
        function actualizarEstadisticas() {
            const totalEstudiantes = estudiantes.length;
            const edadPromedio = totalEstudiantes > 0 
                ? Math.round(estudiantes.reduce((suma, est) => suma + est.edad, 0) / totalEstudiantes)
                : 0;
            const ultimoId = contadorId - 1;

            document.getElementById('totalEstudiantes').textContent = totalEstudiantes;
            document.getElementById('edadPromedio').textContent = edadPromedio;
            document.getElementById('ultimoId').textContent = ultimoId;
        }

        // Función para agregar eventos a los inputs (Enter para enviar)
        function agregarEventos() {
            const inputs = document.querySelectorAll('#addForm input');
            inputs.forEach(input => {
                input.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        agregarEstudiante();
                    }
                });
            });

            const inputsEdit = document.querySelectorAll('#editForm input');
            inputsEdit.forEach(input => {
                input.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        actualizarEstudiante();
                    }
                });
            });
        }

        // Inicializar la aplicación
        function inicializar() {
            actualizarTabla();
            actualizarEstadisticas();
            agregarEventos();
            
            
            estudiantes.push(...ejemplos);
            actualizarTabla();
            actualizarEstadisticas();
        }

        // Inicializar cuando cargue la página
        window.addEventListener('load', inicializar);
