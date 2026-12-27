# Tags e releases — instruções para o dono
## Estado conhecido
- v2.4.0 foi integrada à `main` no commit `2c52f43450fc140e65f6c5e49b4dd8e5bf914a0c`.
- A criação da tag não foi realizada pelo conector GitHub disponível nesta sessão. Não presuma que a tag existe; confira no remoto.
- v2.5.0 está publicada na `main` no commit `acd1819bddb327c49e22b476007c79a8846bc301`. A criação da tag v2.5.0 também não foi solicitada nesta etapa.

## Criar a tag anotada v2.4.0 localmente
No clone atualizado do repositório:

```bash
git fetch origin
git ls-remote --tags origin refs/tags/v2.4.0
```

Se o último comando não retornar uma tag e o clone estiver no repositório correto, execute:

```bash
git tag -a v2.4.0 2c52f43450fc140e65f6c5e49b4dd8e5bf914a0c -m "CyberQuest v2.4.0 — release estável. Notas em CHANGELOG.md e novidades.html. Validações externas da Play Store permanecem pendentes."
git push origin v2.4.0
```

Confirme após o push:

```bash
git ls-remote --tags origin refs/tags/v2.4.0
git show --no-patch --decorate v2.4.0
```

Não force atualização nem mova uma tag já publicada. Se o remoto já listar v2.4.0, confira o commit apontado antes de qualquer ação.

## Padrão para releases futuras
1. Integrar a versão aprovada e validar CI/deploy.
2. Confirmar o SHA exato da release na `main`.
3. Criar tag anotada apontando explicitamente para esse SHA.
4. Enviar somente a tag com `git push origin vX.Y.Z`.
5. Verificar a tag remota e registrar SHA, testes e limitações nas notas.
