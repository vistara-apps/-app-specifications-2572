import { useState } from 'react';
import { Microscope, Cpu, Database, Zap, CheckCircle } from 'lucide-react';

interface DeSciProject {
  id: string;
  name: string;
  description: string;
  type: 'compute' | 'data';
  reward: string;
  participants: number;
  progress: number;
}

export default function DeSciProjects() {
  const [projects] = useState<DeSciProject[]>([
    {
      id: '1',
      name: 'Protein Folding AI',
      description: 'Help train AI models to predict protein structures for drug discovery',
      type: 'compute',
      reward: '$0.05/hour',
      participants: 1247,
      progress: 68,
    },
    {
      id: '2',
      name: 'Climate Data Analysis',
      description: 'Contribute climate sensor data for global warming research',
      type: 'data',
      reward: '$0.10/GB',
      participants: 892,
      progress: 45,
    },
    {
      id: '3',
      name: 'Genomic Sequencing',
      description: 'Provide computing power for DNA sequence analysis',
      type: 'compute',
      reward: '$0.08/hour',
      participants: 2156,
      progress: 82,
    },
    {
      id: '4',
      name: 'Medical Imaging Dataset',
      description: 'Share anonymized medical imaging data for AI training',
      type: 'data',
      reward: '$0.15/image',
      participants: 634,
      progress: 34,
    },
  ]);

  const [contributions, setContributions] = useState<string[]>([]);
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<DeSciProject | null>(null);

  const handleContribute = (project: DeSciProject) => {
    setSelectedProject(project);
    setShowContributeModal(true);
  };

  const confirmContribution = () => {
    if (selectedProject) {
      setContributions([...contributions, selectedProject.id]);
      setShowContributeModal(false);
      setSelectedProject(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">DeSci Projects</h2>
        <p className="text-text-secondary text-sm sm:text-base">Contribute to scientific research and earn rewards</p>
      </div>

      {/* Active Contributions */}
      {contributions.length > 0 && (
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-success" />
            Your Active Contributions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contributions.map((id) => {
              const project = projects.find(p => p.id === id);
              if (!project) return null;
              return (
                <div key={id} className="p-4 bg-surface/60 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    {project.type === 'compute' ? (
                      <Cpu className="w-4 h-4 text-accent" />
                    ) : (
                      <Database className="w-4 h-4 text-accent" />
                    )}
                    <span className="font-medium text-sm">{project.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary">Earning</span>
                    <span className="text-success font-medium">{project.reward}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {projects.map((project) => {
          const isContributing = contributions.includes(project.id);
          return (
            <div key={project.id} className="glass-card p-6 rounded-xl hover:shadow-glow transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    {project.type === 'compute' ? (
                      <Cpu className="w-6 h-6 text-accent" />
                    ) : (
                      <Database className="w-6 h-6 text-accent" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{project.name}</h3>
                    <p className="text-xs text-text-secondary capitalize">{project.type} Contribution</p>
                  </div>
                </div>
                {isContributing && (
                  <div className="px-3 py-1 rounded-full text-xs font-medium bg-success/20 text-success">
                    Active
                  </div>
                )}
              </div>

              <p className="text-sm text-text-secondary mb-4">{project.description}</p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Reward Rate</span>
                  <span className="font-semibold text-accent">{project.reward}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Participants</span>
                  <span className="font-semibold">{project.participants.toLocaleString()}</span>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-text-secondary">Progress</span>
                    <span className="font-semibold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-surface rounded-full h-2">
                    <div
                      className="bg-accent rounded-full h-2 transition-all"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleContribute(project)}
                disabled={isContributing}
                className={`w-full ${isContributing ? 'btn-secondary' : 'btn-primary'} flex items-center justify-center gap-2`}
              >
                {isContributing ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    <span>Contributing</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Start Contributing</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Contribute Modal */}
      {showContributeModal && selectedProject && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card p-6 sm:p-8 rounded-2xl max-w-md w-full">
            <div className="flex items-center gap-3 mb-6">
              <Microscope className="w-6 h-6 text-accent" />
              <h3 className="text-xl sm:text-2xl font-bold">Confirm Contribution</h3>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-surface/60 rounded-lg">
                <h4 className="font-semibold mb-2">{selectedProject.name}</h4>
                <p className="text-sm text-text-secondary mb-3">{selectedProject.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Reward Rate</span>
                  <span className="font-semibold text-accent">{selectedProject.reward}</span>
                </div>
              </div>

              <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
                <p className="text-sm">
                  By contributing, you'll share your {selectedProject.type === 'compute' ? 'computing resources' : 'data'} with this research project. You can stop contributing at any time.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={confirmContribution}
                className="flex-1 btn-primary"
              >
                Start Contributing
              </button>
              <button
                onClick={() => setShowContributeModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}