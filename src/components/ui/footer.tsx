

import {
  Heart,
  Linkedin,
  Mail,
  Github,
  ExternalLink,
  Send,
} from "lucide-react";
import { Card } from "./card";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="md:col-span-3 mt-2 mb-6">
      <Card className="p-6 mx-10 shadow-lg border-l-4 border-l-blue-500 hover:shadow-xl transition-shadow duration-300 bg-card">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Send className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg text-foreground">
            Let's Connect
          </h2>
        </div>

        {/* Social Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <a
            href="mailto:contact.raisulrafi@gmail.com"
            className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 dark:from-blue-950/30 to-transparent rounded-lg border border-blue-200 dark:border-blue-800 hover:shadow-md transition-all duration-300"
          >
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <Mail className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-sm text-foreground">Email</span>
          </a>

          <a
            href="https://linkedin.com/in/rhr3032"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 bg-linear-to-r from-indigo-50 dark:from-indigo-950/30 to-transparent rounded-lg border border-indigo-200 dark:border-indigo-800 hover:shadow-md transition-all duration-300"
          >
            <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
              <Linkedin className="w-4 h-4 text-indigo-600" />
            </div>
            <span className="text-sm text-foreground">LinkedIn</span>
          </a>

          <a
            href="https://github.com/rhr3032"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 bg-gradient-to-r from-gray-50 dark:from-gray-950/30 to-transparent rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-300"
          >
            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800/30 rounded-lg flex items-center justify-center">
              <Github className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </div>
            <span className="text-sm text-foreground">GitHub</span>
          </a>

          <a
            href="https://behance.net/rhr3032"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 bg-linear-to-r from-purple-50 dark:from-purple-950/30 to-transparent rounded-lg border border-purple-200 dark:border-purple-800 hover:shadow-md transition-all duration-300"
          >
            <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
              <ExternalLink className="w-4 h-4 text-purple-600" />
            </div>
            <span className="text-sm text-foreground">Behance</span>
          </a>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-muted-foreground">
              Available for opportunities
            </span>
          </div>
          
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by Raisul R. © {currentYear}
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Footer;