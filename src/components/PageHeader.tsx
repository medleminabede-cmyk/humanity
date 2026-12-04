import { Icon, type IconName } from './Icon';

export function PageHeader({ title, lead, icon }: { title: string; lead?: string; icon?: IconName }) {
  return (
    <header className="page-header">
      <h1>{icon && <Icon name={icon} size={32} className="page-header-icon" />}{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}
