// Dashboard para AutoDealer
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si el usuario está logueado
    const userData = localStorage.getItem('autodealer_user');
    
    if (!userData) {
        // Si no hay sesión, redirigir al login
        window.location.href = 'login.html';
        return;
    }
    
    const user = JSON.parse(userData);
    
    // Mostrar información del usuario
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userRole').textContent = 
        user.role === 'admin' ? 'Administrador' : 
        user.role === 'seller' ? 'Vendedor' : 'Cliente';
    
    // Actualizar fecha actual
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('es-ES', options);
    
    // Datos de ejemplo para el dashboard
    const recentVehicles = [
        { id: 1, name: 'Toyota Corolla 2022', date: '2023-10-15', status: 'visto' },
        { id: 2, name: 'Ford Mustang 2021', date: '2023-10-12', status: 'favorito' },
        { id: 3, name: 'Honda Civic 2023', date: '2023-10-10', status: 'visto' },
        { id: 4, name: 'BMW X5 2022', date: '2023-10-05', status: 'interesado' }
    ];
    
    const appointments = [
        { id: 1, service: 'Prueba de Manejo - Toyota RAV4', date: '2023-10-20', time: '10:00 AM', status: 'pending' },
        { id: 2, service: 'Mantenimiento General', date: '2023-10-25', time: '2:30 PM', status: 'confirmed' },
        { id: 3, service: 'Revisión de Financiamiento', date: '2023-10-18', time: '11:00 AM', status: 'completed' }
    ];
    
    const messages = [
        { id: 1, sender: 'Juan Pérez (Vendedor)', subject: 'Seguimiento Toyota Corolla', date: 'Hoy', preview: 'Hola, quería saber si tienes alguna pregunta sobre el Toyota Corolla que viste...', unread: true },
        { id: 2, sender: 'Soporte AutoDealer', subject: 'Confirmación de Cita', date: 'Ayer', preview: 'Tu cita para prueba de manejo ha sido confirmada para el 20 de octubre...', unread: true },
        { id: 3, sender: 'María Gómez', subject: 'Re: Financiamiento aprobado', date: '2 días', preview: '¡Buenas noticias! Tu solicitud de financiamiento ha sido aprobada...', unread: false }
    ];
    
    // Actualizar contadores
    document.getElementById('vehiclesCount').textContent = recentVehicles.length;
    document.getElementById('appointmentsCount').textContent = appointments.length;
    document.getElementById('messagesCount').textContent = messages.filter(m => m.unread).length;
    document.getElementById('favoritesCount').textContent = recentVehicles.filter(v => v.status === 'favorito').length;
    
    // Renderizar vehículos recientes
    const vehiclesTable = document.getElementById('recentVehiclesTable');
    recentVehicles.forEach(vehicle => {
        const row = document.createElement('tr');
        
        let statusBadge = '';
        if (vehicle.status === 'favorito') {
            statusBadge = '<span class="status completed">Favorito</span>';
        } else if (vehicle.status === 'interesado') {
            statusBadge = '<span class="status in-progress">Interesado</span>';
        } else {
            statusBadge = '<span class="status pending">Visto</span>';
        }
        
        row.innerHTML = `
            <td>${vehicle.name}</td>
            <td>${formatDate(vehicle.date)}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn-action" onclick="viewVehicle(${vehicle.id})">Ver</button>
                <button class="btn-action secondary" onclick="removeVehicle(${vehicle.id})">Quitar</button>
            </td>
        `;
        
        vehiclesTable.appendChild(row);
    });
    
    // Renderizar citas
    const appointmentsTable = document.getElementById('appointmentsTable');
    appointments.forEach(appointment => {
        const row = document.createElement('tr');
        
        let statusBadge = '';
        if (appointment.status === 'confirmed') {
            statusBadge = '<span class="status completed">Confirmada</span>';
        } else if (appointment.status === 'pending') {
            statusBadge = '<span class="status pending">Pendiente</span>';
        } else {
            statusBadge = '<span class="status in-progress">Completada</span>';
        }
        
        row.innerHTML = `
            <td>${appointment.service}</td>
            <td>${formatDate(appointment.date)}</td>
            <td>${appointment.time}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn-action" onclick="viewAppointment(${appointment.id})">Detalles</button>
                ${appointment.status === 'pending' ? 
                    `<button class="btn-action secondary" onclick="cancelAppointment(${appointment.id})">Cancelar</button>` : 
                    ''}
            </td>
        `;
        
        appointmentsTable.appendChild(row);
    });
    
    // Renderizar mensajes
    const messagesList = document.getElementById('messagesList');
    messages.forEach(message => {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-item';
        messageDiv.style.cssText = `
            padding: 15px;
            border-bottom: 1px solid #eee;
            display: flex;
            align-items: center;
            gap: 15px;
            cursor: pointer;
            transition: background-color 0.3s;
            background-color: ${message.unread ? '#f8f9fa' : 'white'};
        `;
        
        messageDiv.innerHTML = `
            <div style="width: 40px; height: 40px; border-radius: 50%; background-color: ${message.unread ? '#3498db' : '#95a5a6'}; 
                        display: flex; align-items: center; justify-content: center; color: white;">
                <i class="fas fa-envelope${message.unread ? '' : '-open'}"></i>
            </div>
            <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <strong style="color: #2c3e50;">${message.sender}</strong>
                    <span style="color: #7f8c8d; font-size: 14px;">${message.date}</span>
                </div>
                <div style="font-weight: ${message.unread ? '600' : 'normal'}; color: #2c3e50; margin-bottom: 5px;">
                    ${message.subject}
                </div>
                <div style="color: #666; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    ${message.preview}
                </div>
            </div>
            ${message.unread ? '<div style="width: 10px; height: 10px; border-radius: 50%; background-color: #e74c3c;"></div>' : ''}
        `;
        
        messageDiv.addEventListener('click', () => {
            viewMessage(message.id);
        });
        
        messagesList.appendChild(messageDiv);
    });
    
    // Botones de acción
    document.getElementById('newAppointmentBtn').addEventListener('click', () => {
        alert('En un sistema real, esto abriría un formulario para agendar nueva cita.');
    });
    
    document.getElementById('newMessageBtn').addEventListener('click', () => {
        alert('En un sistema real, esto abriría un formulario para enviar nuevo mensaje.');
    });
    
    // Funciones auxiliares
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
    }
});

// Funciones globales para el dashboard
function viewVehicle(id) {
    alert(`Mostrando detalles del vehículo #${id}`);
    // En un sistema real, redirigiría a la página del vehículo
    window.location.href = `catalog.html#vehicle-${id}`;
}

function removeVehicle(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este vehículo de tu historial?')) {
        alert(`Vehículo #${id} eliminado del historial (simulación)`);
        // En un sistema real, harías una petición al servidor
    }
}

function viewAppointment(id) {
    alert(`Mostrando detalles de la cita #${id}`);
}

function cancelAppointment(id) {
    if (confirm('¿Estás seguro de que quieres cancelar esta cita?')) {
        alert(`Cita #${id} cancelada (simulación)`);
        // En un sistema real, harías una petición al servidor
    }
}

function viewMessage(id) {
    alert(`Mostrando mensaje #${id}\n\nEn un sistema real, esto mostraría el mensaje completo.`);
}