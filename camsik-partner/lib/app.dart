import 'package:flutter/material.dart';
import 'package:sizer/sizer.dart';
import 'core/routes/app_routes.dart';
import 'core/theme/app_theme.dart';
import 'core/utils/session_manager.dart';

final GlobalKey<ScaffoldMessengerState> scaffoldMessengerKey =
    GlobalKey<ScaffoldMessengerState>();
final GlobalKey<NavigatorState> navigatorKey = GlobalKey<NavigatorState>();

class oursellersPartnerApp extends StatefulWidget {
  const oursellersPartnerApp({super.key});

  @override
  State<oursellersPartnerApp> createState() => _oursellersPartnerAppState();
}

class _oursellersPartnerAppState extends State<oursellersPartnerApp> {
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
          title: 'oursellers Partner',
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
