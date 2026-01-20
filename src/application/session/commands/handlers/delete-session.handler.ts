import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { DeleteSessionCommand } from '../impl/delete-session.command';
import type { ISessionRepository } from '../../../../domain/session/repositories/session.repository.interface';

@CommandHandler(DeleteSessionCommand)
export class DeleteSessionHandler implements ICommandHandler<DeleteSessionCommand> {
  constructor(
    @Inject('ISessionRepository')
    private readonly sessionRepository: ISessionRepository,
  ) {}

  async execute(command: DeleteSessionCommand): Promise<void> {
    const { id } = command;

    const exists = await this.sessionRepository.existsById(id);
    if (!exists) {
      throw new NotFoundException(`Session with ID ${id} not found`);
    }

    await this.sessionRepository.delete(id);
  }
}
