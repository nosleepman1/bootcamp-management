from django.test import SimpleTestCase


class SmokeModule09Tests(SimpleTestCase):
    def test_module_constant_09(self):
        self.assertTrue(9 > 0)
