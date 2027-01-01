import { ModuleForm } from '../module-form';
import { PageHeader } from '@/components/page-header';

export default function NewModulePage()
{
  return (
    <>
      <PageHeader title="New module" back={{ href: '/mentor/modules', label: 'Modules' }}>
        <p>Save the module first. Then you can add resources and questions.</p>
      </PageHeader>
      <div className="form"><ModuleForm /></div>
    </>
  );
}
