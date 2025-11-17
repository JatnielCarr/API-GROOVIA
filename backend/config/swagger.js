const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Groovia API',
      version: '1.0.0',
      description: 'API para la aplicación Groovia - Red social de baile',
      contact: {
        name: 'Groovia Team',
        email: 'support@groovia.com'
      },
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Servidor de desarrollo',
      },
      {
        url: 'https://api.groovia.com',
        description: 'Servidor de producción',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            uid: {
              type: 'string',
              description: 'ID único del usuario',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Correo electrónico del usuario',
            },
            displayName: {
              type: 'string',
              description: 'Nombre para mostrar',
            },
            photoURL: {
              type: 'string',
              description: 'URL de la foto de perfil',
            },
            role: {
              type: 'string',
              enum: ['user', 'instructor', 'admin'],
              description: 'Rol del usuario',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de creación',
            },
          },
        },
        Academia: {
          type: 'object',
          required: ['nombre', 'descripcion', 'direccion'],
          properties: {
            nombre: {
              type: 'string',
              description: 'Nombre de la academia',
              example: 'Academia de Salsa Havana',
            },
            descripcion: {
              type: 'string',
              description: 'Descripción de la academia',
              example: 'Academia especializada en salsa cubana y bachata',
            },
            direccion: {
              type: 'object',
              description: 'Dirección completa de la academia',
              properties: {
                calle: {
                  type: 'string',
                  example: 'Calle Gran Vía 45',
                },
                ciudad: {
                  type: 'string',
                  example: 'Madrid',
                },
                codigoPostal: {
                  type: 'string',
                  example: '28013',
                },
                pais: {
                  type: 'string',
                  example: 'España',
                },
              },
            },
            telefono: {
              type: 'string',
              description: 'Número de teléfono',
              example: '+34 912 345 678',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Correo electrónico',
              example: 'contacto@academiahavana.com',
            },
            sitioWeb: {
              type: 'string',
              format: 'uri',
              description: 'URL del sitio web',
              example: 'https://www.academiahavana.com',
            },
            imagen: {
              type: 'string',
              format: 'uri',
              description: 'URL de la imagen de la academia',
              example: 'https://ejemplo.com/imagenes/academia.jpg',
            },
            horarios: {
              type: 'object',
              description: 'Horarios de apertura por día',
              properties: {
                lunes: {
                  type: 'object',
                  properties: {
                    apertura: { type: 'string', example: '10:00' },
                    cierre: { type: 'string', example: '22:00' },
                  },
                },
                martes: {
                  type: 'object',
                  properties: {
                    apertura: { type: 'string', example: '10:00' },
                    cierre: { type: 'string', example: '22:00' },
                  },
                },
                miercoles: {
                  type: 'object',
                  properties: {
                    apertura: { type: 'string', example: '10:00' },
                    cierre: { type: 'string', example: '22:00' },
                  },
                },
                jueves: {
                  type: 'object',
                  properties: {
                    apertura: { type: 'string', example: '10:00' },
                    cierre: { type: 'string', example: '22:00' },
                  },
                },
                viernes: {
                  type: 'object',
                  properties: {
                    apertura: { type: 'string', example: '10:00' },
                    cierre: { type: 'string', example: '23:00' },
                  },
                },
                sabado: {
                  type: 'object',
                  properties: {
                    apertura: { type: 'string', example: '12:00' },
                    cierre: { type: 'string', example: '23:00' },
                  },
                },
                domingo: {
                  type: 'object',
                  properties: {
                    apertura: { type: 'string', example: '12:00' },
                    cierre: { type: 'string', example: '20:00' },
                  },
                },
              },
              example: {
                lunes: { apertura: '10:00', cierre: '22:00' },
                martes: { apertura: '10:00', cierre: '22:00' },
                miercoles: { apertura: '10:00', cierre: '22:00' },
                jueves: { apertura: '10:00', cierre: '22:00' },
                viernes: { apertura: '10:00', cierre: '23:00' },
                sabado: { apertura: '12:00', cierre: '23:00' },
                domingo: { apertura: '12:00', cierre: '20:00' },
              },
            },
            estilos: {
              type: 'array',
              description: 'Estilos de baile que se enseñan',
              items: {
                type: 'string',
              },
              example: ['Salsa', 'Bachata', 'Kizomba'],
            },
          },
        },
        Clase: {
          type: 'object',
          required: ['nombre', 'estilo', 'nivel', 'academiaId'],
          properties: {
            nombre: {
              type: 'string',
              description: 'Nombre de la clase',
              example: 'Salsa Intermedia',
            },
            descripcion: {
              type: 'string',
              description: 'Descripción de la clase',
              example: 'Clase de salsa para nivel intermedio con énfasis en giros',
            },
            estilo: {
              type: 'string',
              description: 'Estilo de baile',
              example: 'Salsa',
            },
            nivel: {
              type: 'string',
              enum: ['Principiante', 'Intermedio', 'Avanzado'],
              description: 'Nivel de dificultad',
              example: 'Intermedio',
            },
            instructorId: {
              type: 'string',
              description: 'ID del instructor',
              example: 'user123abc',
            },
            academiaId: {
              type: 'string',
              description: 'ID de la academia',
              example: 'academia456def',
            },
            horario: {
              type: 'object',
              description: 'Horario de la clase',
              properties: {
                diaSemana: {
                  type: 'string',
                  example: 'Lunes',
                },
                horaInicio: {
                  type: 'string',
                  example: '19:00',
                },
                horaFin: {
                  type: 'string',
                  example: '20:30',
                },
              },
              example: {
                diaSemana: 'Lunes',
                horaInicio: '19:00',
                horaFin: '20:30',
              },
            },
            precio: {
              type: 'number',
              description: 'Precio de la clase',
              example: 15.00,
            },
            cupoMaximo: {
              type: 'integer',
              description: 'Cupo máximo de estudiantes',
              example: 20,
            },
            duracion: {
              type: 'integer',
              description: 'Duración en minutos',
              example: 90,
            },
          },
        },
        Evento: {
          type: 'object',
          required: ['titulo', 'fecha', 'ubicacion'],
          properties: {
            titulo: {
              type: 'string',
              description: 'Título del evento',
              example: 'Festival de Salsa Madrid 2025',
            },
            descripcion: {
              type: 'string',
              description: 'Descripción del evento',
              example: 'Gran festival de salsa con los mejores bailarines internacionales',
            },
            fecha: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha y hora del evento',
              example: '2025-12-15T20:00:00Z',
            },
            ubicacion: {
              type: 'object',
              description: 'Ubicación del evento',
              properties: {
                nombre: {
                  type: 'string',
                  example: 'Palacio de Congresos',
                },
                direccion: {
                  type: 'string',
                  example: 'Paseo de la Castellana 99',
                },
                ciudad: {
                  type: 'string',
                  example: 'Madrid',
                },
                pais: {
                  type: 'string',
                  example: 'España',
                },
              },
              example: {
                nombre: 'Palacio de Congresos',
                direccion: 'Paseo de la Castellana 99',
                ciudad: 'Madrid',
                pais: 'España',
              },
            },
            organizadorId: {
              type: 'string',
              description: 'ID del organizador',
              example: 'user789ghi',
            },
            imagen: {
              type: 'string',
              format: 'uri',
              description: 'URL de la imagen del evento',
              example: 'https://ejemplo.com/imagenes/evento.jpg',
            },
            precio: {
              type: 'number',
              description: 'Precio de entrada',
              example: 25.00,
            },
            capacidad: {
              type: 'integer',
              description: 'Capacidad máxima',
              example: 500,
            },
            tipo: {
              type: 'string',
              enum: ['Social', 'Taller', 'Festival', 'Competencia'],
              description: 'Tipo de evento',
              example: 'Festival',
            },
            estilos: {
              type: 'array',
              description: 'Estilos de baile del evento',
              items: {
                type: 'string',
              },
              example: ['Salsa', 'Bachata'],
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Mensaje de error',
            },
            error: {
              type: 'string',
              description: 'Detalle del error',
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./api/routes/*.js'], // Rutas donde buscar la documentación
};

const specs = swaggerJsdoc(options);

module.exports = specs;
