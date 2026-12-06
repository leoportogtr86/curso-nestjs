import assert = require('node:assert/strict');
import { describe, it, beforeEach } from 'node:test';
import { Test, TestingModule } from '@nestjs/testing';
import { JogadorService } from './jogador.service';
import { JogadorController } from './jogador.controller';

describe('JogadorController', () => {
  let controller: JogadorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JogadorController],
      providers: [JogadorService],
    }).compile();

    controller = module.get<JogadorController>(JogadorController);
  });

  it('should be defined', () => {
    assert.ok(controller);
  });
});
