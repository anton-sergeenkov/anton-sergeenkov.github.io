# ESLint

## Почему ESLint 9, а не 10

В `devDependencies` закреплён `eslint@^9`, хотя уже вышел ESLint 10.

Линтер настроен через `eslint-config-next`. Этот пакет подтягивает плагины, которые официально поддерживают ESLint только до 9-й версии:

| Плагин из `eslint-config-next` | Поддерживаемый `eslint` |
| ------------------------------ | ----------------------- |
| `eslint-plugin-import`         | до `^9`                 |
| `eslint-plugin-jsx-a11y`       | до `^9`                 |
| `eslint-plugin-react`          | до `^9.7`               |

С ESLint 10 линтер работает, но каждый `npm install` выводит длинный список предупреждений `ERESOLVE overriding peer dependency`. Чтобы установка проходила без предупреждений, ESLint откачен до 9-й ветки.

`eslint-config-next` откатывать не нужно: его версия должна совпадать с версией Next.js.

### Нюанс

При установке npm сообщает, что ESLint 9 больше не поддерживается (`This version is no longer supported`). Для линтера это не критично: он стоит в `devDependencies` и не попадает в сборку сайта. Но обновлений безопасности для 9-й ветки больше не будет.

### Когда переходить на ESLint 10

Как только плагины из таблицы объявят поддержку ESLint 10. Проверить можно так:

```bash
npm view eslint-plugin-react peerDependencies.eslint
npm view eslint-plugin-import peerDependencies.eslint
npm view eslint-plugin-jsx-a11y peerDependencies.eslint
```

Если во всех трёх ответах есть `^10`, обновляйтесь:

```bash
npm i -D eslint@^10
```

Перейти на ESLint 10 можно и раньше: отказаться от `eslint-config-next` и собрать конфиг вручную из пакетов, которые уже поддерживают 10-ю версию. Это `@next/eslint-plugin-next`, `eslint-plugin-react-hooks`, `typescript-eslint` и `@eslint-react/eslint-plugin` вместо `eslint-plugin-react`. Минус: пропадут правила доступности `eslint-plugin-jsx-a11y`, потому что у него нет замены с поддержкой ESLint 10, а конфиг придётся обновлять самому при выходе новых версий Next.js.
