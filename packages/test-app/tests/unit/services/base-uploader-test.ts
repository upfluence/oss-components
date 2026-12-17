import { setupTest } from 'ember-qunit';
import { module, test } from 'qunit';

module('Unit | Service | base-uploader', function (hooks) {
  setupTest(hooks);

  hooks.beforeEach(function () {
    this.service = this.owner.lookup('service:base-uploader');
  });

  test('it exists', function (assert) {
    assert.ok(this.service);
  });

  module('#validate method', function (hooks) {
    hooks.beforeEach(function () {
      this.request = {
        file: new File(
          [
            new Blob([
              'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
            ])
          ],
          '1px.png',
          { type: 'image/png' }
        ),
        privacy: 'private',
        scope: 'anonymous'
      };
    });

    test('it passes if no validation is provided', async function (assert) {
      this.validationRules = [];
      assert.deepEqual(await this.service.validate(this.request, this.validationRules), {
        passes: true,
        validations: []
      });
    });

    test('it filters out rules with empty values and passes', async function (assert) {
      this.validationRules = [
        { type: 'filetype', value: [] },
        { type: 'filesize', value: null }
      ];
      assert.deepEqual(await this.service.validate(this.request, this.validationRules), {
        passes: true,
        validations: []
      });
    });

    module('FileType validator', function () {
      test("it does not pass if the file's type is not one of the allowed ones", async function (assert) {
        this.validationRules = [{ type: 'filetype', value: ['pdf'] }];
        assert.deepEqual(await this.service.validate(this.request, this.validationRules), {
          passes: false,
          validations: [
            {
              passes: false,
              rule: {
                type: 'filetype',
                value: ['pdf']
              }
            }
          ]
        });
      });

      test("it passes if the file's type is one of the allowed ones", async function (assert) {
        this.validationRules = [{ type: 'filetype', value: ['png'] }];
        assert.deepEqual(await this.service.validate(this.request, this.validationRules), {
          passes: true,
          validations: [
            {
              passes: true,
              rule: {
                type: 'filetype',
                value: ['png']
              }
            }
          ]
        });
      });

      test("it passes if the file's type matches one of a templated filetype", async function (assert) {
        this.validationRules = [{ type: 'filetype', value: ['image'] }];
        assert.deepEqual(await this.service.validate(this.request, this.validationRules), {
          passes: true,
          validations: [
            {
              passes: true,
              rule: {
                type: 'filetype',
                value: ['png', 'jpg', 'jpeg']
              }
            }
          ]
        });
      });
    });

    module('FileSize validator', function () {
      test('it does not pass if the file is heavier than the maximum allowed', async function (assert) {
        this.validationRules = [{ type: 'filesize', value: '1B' }];
        assert.deepEqual(await this.service.validate(this.request, this.validationRules), {
          passes: false,
          validations: [
            {
              passes: false,
              rule: {
                type: 'filesize',
                value: '1B'
              }
            }
          ]
        });
      });

      test('it passes if the file is heavier than the maximum allowed', async function (assert) {
        this.validationRules = [{ type: 'filesize', value: '10MB' }];
        assert.deepEqual(await this.service.validate(this.request, this.validationRules), {
          passes: true,
          validations: [
            {
              passes: true,
              rule: {
                type: 'filesize',
                value: '10MB'
              }
            }
          ]
        });
      });
    });
  });

  test('calling the `url` getter throws throws a NotImplemented error', function (assert: Assert) {
    assert.throws(
      () => this.service.url,
      (error: Error) =>
        error.message ===
        '[@upfluence/oss-components::uploader] NotImpemented: Please extend this service and inherit this method.'
    );
  });

  test('calling the upload method throws a NotImplemented error', function (assert) {
    assert.expect(1);
    try {
      this.service.upload(
        {
          file: new File(
            [
              new Blob([
                'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
              ])
            ],
            '1px.png',
            { type: 'image/png' }
          ),
          privacy: 'private',
          scope: 'anonymous'
        },
        []
      );
    } catch (error: any) {
      assert.strictEqual(
        error.message,
        '[@upfluence/oss-components::uploader] NotImpemented: Please extend this service and inherit this method.'
      );
    }
  });
});
