const types = [
  'Feat',
  'Delete',
  'Mod',
  'Add',
  'Fix',
  'Chore',
  'HOTFIX',
  'Rename',
  'Docs',
  'Refactor',
  'Comment',
  'Test',
  'Style',
]

export default {
  parserPreset: {
    parserOpts: {
      headerPattern:
        /^\[(Feat|Delete|Mod|Add|Fix|Chore|HOTFIX|Rename|Docs|Refactor|Comment|Test|Style)\](?: #\d+)? (.+)$/,
      headerCorrespondence: ['type', 'subject'],
    },
  },
  rules: {
    'type-enum': [2, 'always', types],
    'type-empty': [2, 'never'],
    'subject-empty': [2, 'never'],
    'header-max-length': [2, 'always', 100],
  },
}
