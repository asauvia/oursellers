import 'package:flutter/material.dart';
import 'package:sizer/sizer.dart';
import 'core/routes/app_routes.dart';
import 'core/theme/app_theme.dart';
import 'core/utils/session_manager.dart';

final GlobalKey<ScaffoldMessengerState> scaffoldMessengerKey =
    GlobalKey<ScaffoldMessengerState>();
final GlobalKey<NavigatorState> navigatorKey = GlobalKey<NavigatorState>();

class oursellersDeliveryApp extends StatefulWidget {
  const oursellersDeliveryApp({super.key});

  @override
  State<oursellersDeliveryApp> createState() => _oursellersDeliveryAppState();
}

class _oursellersDeliveryAppState extends State<oursellersDeliveryApp> {
  @override
  void initState() {
    super.initState();
    SessionManager.onForceLogout = () {
      navigatorKey.currentState?.pushNamedAndRemoveUntil(
        AppRoutes.login,
        (route) => false,
      );
    };
  }

  @override
  Widget build(BuildContext context) {
    return Sizer(
      builder: (context, orientation, deviceType) {
        return MaterialApp(
          title: 'oursellers Delivery',
          navigatorKey: navigatorKey,
          scaffoldMessengerKey: scaffoldMessengerKey,
          debugShowCheckedModeBanner: false,
          theme: AppTheme.lightTheme,
          initialRoute: AppRoutes.initial,
          onGenerateRoute: AppRoutes.onGenerateRoute,
        );
      },
    );
  }
}
