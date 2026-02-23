import { Command } from 'commander';
import { addObject } from './commands/add';
import { listObjects } from './commands/list';
import { deleteObject } from './commands/delete';

const program = new Command();

program
  .name('astral-catalog')
  .description('A CLI celestial object catalog')
  .version('1.0.0');

program
  .command('add <name>')
  .description('Catalog a new celestial object')
  .option('-t, --type <type>', 'Object type')
  .action((name: string, options: { type?: string }) => {
    const type = options.type || 'Unknown';
    addObject(name, type);
  });

program
  .command('list')
  .description('List all cataloged objects')
  .action(() => {
    listObjects();
  });

program
  .command('delete <id>')
  .description('Delete an object by ID')
  .action((id: string) => {
    const objectId = parseInt(id);
    deleteObject(objectId);
  });

export { program };
