import { ModuleForm } from '../module-form';

export default function NewModulePage()
{
  return (
    <>
      <h1>New module</h1>
      <p>Save the module first. Then you can add resources and questions.</p>
      <ModuleForm />
    </>
  );
}
