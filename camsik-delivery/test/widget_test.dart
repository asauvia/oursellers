import 'package:flutter_test/flutter_test.dart';
import 'package:casmik_delivery_app/app.dart';

void main() {
  testWidgets('oursellersDeliveryApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const oursellersDeliveryApp());
    expect(find.byType(oursellersDeliveryApp), findsOneWidget);
  });
}
