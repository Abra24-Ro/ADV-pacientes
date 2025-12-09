import { Github, Linkedin, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-10">
      <div className="container mx-auto py-5 flex flex-col items-center gap-3 text-center px-4">
        {/* Texto */}
        <p className="text-sm text-gray-600">
          Creado por <span className="font-medium text-gray-800">raroDev</span>{" "}
          &copy; {new Date().getFullYear()}
        </p>

        {/* Redes */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Abra24-Ro"
            target="_blank"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Github className="h-6 w-6" />
          </a>

          <a
            href="https://www.linkedin.com/in/robinson-ojeda-9273a4346/"
            target="_blank"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Linkedin className="h-6 w-6" />
          </a>

          <a
            href="#"
            target="_blank"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Facebook className="h-6 w-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};
