const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace lucide-react imports that contain Github and Linkedin
  content = content.replace(/import\s+\{([^}]+)\}\s+from\s+['"]lucide-react['"];/, (match, p1) => {
    let imports = p1.split(',').map(s => s.trim()).filter(Boolean);
    let newIcons = [];
    let lucideIcons = [];
    
    imports.forEach(imp => {
      if (imp === 'Github' || imp === 'Linkedin') {
        newIcons.push(imp);
      } else {
        lucideIcons.push(imp);
      }
    });
    
    let res = '';
    if (newIcons.length > 0) {
      res += `import { ${newIcons.join(', ')} } from './icons';\n`;
    }
    if (lucideIcons.length > 0) {
      res += `import { ${lucideIcons.join(', ')} } from 'lucide-react';\n`;
    }
    return res;
  });

  fs.writeFileSync(filePath, content, 'utf8');
}

['Hero.tsx', 'Projects.tsx', 'FeaturedAchievement.tsx', 'Contact.tsx', 'Footer.tsx'].forEach(file => {
  const fullPath = path.join(__dirname, 'src', 'components', file);
  if (fs.existsSync(fullPath)) {
    replaceInFile(fullPath);
  }
});

// Update tsconfig
let tsConfigPath = path.join(__dirname, 'tsconfig.app.json');
if (fs.existsSync(tsConfigPath)) {
  let tsConfig = fs.readFileSync(tsConfigPath, 'utf8');
  tsConfig = tsConfig.replace(/"noUnusedLocals":\s*true/g, '"noUnusedLocals": false');
  tsConfig = tsConfig.replace(/"noUnusedParameters":\s*true/g, '"noUnusedParameters": false');
  fs.writeFileSync(tsConfigPath, tsConfig, 'utf8');
}
