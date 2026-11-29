from django.test import SimpleTestCase


class SmokeModule02Tests(SimpleTestCase):
    def test_module_constant_02(self):
        self.assertTrue(2 > 0)
