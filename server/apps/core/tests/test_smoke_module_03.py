from django.test import SimpleTestCase


class SmokeModule03Tests(SimpleTestCase):
    def test_module_constant_03(self):
        self.assertTrue(3 > 0)
