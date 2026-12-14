export interface Tool {
  name: string;
  icon: string;
}

export interface ToolCategory {
  category: string;
  tools: Tool[];
}

export const toolCategories: ToolCategory[] = [
  {
    category: 'Languages',
    tools: [
      { name: 'Java', icon: 'simple-icons:openjdk' },
      { name: 'SQL', icon: 'lucide:database' },
      { name: 'Python', icon: 'simple-icons:python' },
      { name: 'JavaScript', icon: 'simple-icons:javascript' },
      { name: 'HTML', icon: 'simple-icons:html5' },
      { name: 'CSS', icon: 'simple-icons:css' }
    ]
  },
  {
    category: 'Java Technologies',
    tools: [
      { name: 'Core Java', icon: 'simple-icons:openjdk' },
      { name: 'JDBC', icon: 'lucide:plug' },
      { name: 'Servlets', icon: 'lucide:server' },
      { name: 'Collections', icon: 'lucide:layers' },
      { name: 'Exceptions', icon: 'lucide:triangle-alert' },
      { name: 'OOP', icon: 'lucide:boxes' }
    ]
  },
  {
    category: 'Frameworks',
    tools: [
      { name: 'Spring Boot', icon: 'simple-icons:springboot' },
      { name: 'Spring MVC', icon: 'simple-icons:spring' },
      { name: 'REST APIs', icon: 'lucide:webhook' },
      { name: 'React', icon: 'simple-icons:react' },
      { name: 'Node.js', icon: 'simple-icons:nodedotjs' },
      { name: 'Express.js', icon: 'simple-icons:express' }
    ]
  },
  {
    category: 'Database',
    tools: [
      { name: 'MySQL', icon: 'simple-icons:mysql' },
      { name: 'Oracle SQL', icon: 'simple-icons:oracle' },
      { name: 'MongoDB', icon: 'simple-icons:mongodb' },
      { name: 'DBMS', icon: 'lucide:database' }
    ]
  },
  {
    category: 'Tools',
    tools: [
      { name: 'Git', icon: 'simple-icons:git' },
      { name: 'GitHub', icon: 'simple-icons:github' },
      { name: 'Maven', icon: 'simple-icons:apachemaven' },
      { name: 'Postman', icon: 'simple-icons:postman' },
      { name: 'IntelliJ IDEA', icon: 'simple-icons:intellijidea' },
      { name: 'VS Code', icon: 'simple-icons:visualstudiocode' }
    ]
  },
  {
    category: 'Core Concepts',
    tools: [
      { name: 'DSA', icon: 'lucide:binary' },
      { name: 'Multi-threading', icon: 'lucide:git-fork' },
      { name: 'DB Normal Forms', icon: 'lucide:table' },
      { name: 'Computer Vision', icon: 'lucide:eye' }
    ]
  }
];
