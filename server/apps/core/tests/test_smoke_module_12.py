from django.test import SimpleTestCase


class SmokeModule12Tests(SimpleTestCase):
    def test_module_constant_12(self):
        self.assertTrue(12 > 0)
