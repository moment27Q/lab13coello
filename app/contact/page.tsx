import { Metadata } from 'next';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contacto',
  description: `Ponte en contacto con ${personalInfo.name}`,
  openGraph: {
    title: 'Contacto - Portafolio',
    description: `Ponte en contacto con ${personalInfo.name}`,
  },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contacto</h1>
        <p className="text-lg text-gray-600 mb-8">
          ¿Tienes un proyecto en mente? ¡Me encantaría escucharte!
        </p>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <form className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="tu@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Cuéntame sobre tu proyecto..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition text-center"
          >
            <span className="text-2xl mb-2">✉</span>
            <span className="font-medium text-gray-900">Email</span>
            <span className="text-sm text-gray-600">{personalInfo.email}</span>
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition text-center"
          >
            <span className="text-2xl mb-2">&#60;/&#62;</span>
            <span className="font-medium text-gray-900">GitHub</span>
            <span className="text-sm text-gray-600">Ver repositorios</span>
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition text-center"
          >
            <span className="text-2xl mb-2">in</span>
            <span className="font-medium text-gray-900">LinkedIn</span>
            <span className="text-sm text-gray-600">Conectar</span>
          </a>
        </div>
      </div>
    </div>
  );
}
