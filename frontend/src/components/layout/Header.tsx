import React from 'react';
import { Menu, X, User, LogOut, LogIn, User2, UserCog2, Award,  } from 'lucide-react';
import {  NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../features/auth/store/useAuthStore';
import Avatar from '../reusable/Avatar';
import { authService } from '@/features/auth/service/authService';
import { Button } from '../ui/Button';
import { ROLES, USER_ROLES } from '@/constants/constants';
import SearchBar from '../reusable/SearchBar';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading,logOut} = useAuthStore();
  if (isLoading) return <div className="w-10 h-10" />;


  const switchUserMode=async()=>{
    if(user){
     const  role=user.activeRole===USER_ROLES.USER?USER_ROLES.TRAINER:USER_ROLES.USER;
      const data=await  authService.setActiveRole(user?.email,role);
         window.location.href = `/${data.user.activeRole}/dashboard`;
    }
  }
 
 const ToDashboard = () => user && navigate(`/${user.activeRole}/dashboard`);
  return (
    <header className="fixed top-0 left-0 z-50 w-full shrink-0 p-0 border-border bg-background/80 backdrop-blur-md transition-all">
      <div className="section-container px-4  flex h-16 md:h-20 items-center  justify-between">
       <div   
          className={`flex items-center w-full justify-center md:justify-start md:w-auto  bg-black cursor-pointer group`}
          onClick={() => navigate('/')}
        >
          <img 
              src="/sportfithub_logo.png" 
              alt="SportFitHub" 
              className="h-15 w-auto  md:h-20 px-4 object-contain transition-transform group-hover:scale-105"
          />   
          
        </div>

        {user?.activeRole !== ROLES.TRAINER && (
          <nav className="hidden md:flex items-center space-x-10 justify-evenly">
            {['Sports', 'Fitness'].map((item) => (
                 <NavLink
                key={item}
                to={`/${item.toLowerCase()}`}
                className={({ isActive }) =>
                    `text-sm font-bold uppercase tracking-widest transition-colors ${
                        isActive
                            ? 'text-primary'
                            : 'text-muted-foreground hover:text-primary'
                    }`
                }
            >
                {item}
            </NavLink>
            ))}
          </nav>
        )}
        {user?.activeRole !== ROLES.TRAINER && (
          <div className="hidden md:block">
            <SearchBar
              value={query}
              onChange={setQuery}
              onClear={() => setQuery('')}
              onSearch={() => navigate(`/sessions?q=${encodeURIComponent(query)}`)}
              placeholder="Search ..."
            />
          </div>
        )}
        <div className="hidden md:flex place-items-left me-20 ">
          {!isAuthenticated ? (
            <Button
              variant="outline"
              onClick={() => navigate('/login')}
              className="p-2 rounded-full hover:bg-muted transition-colors group"
            >
              <User className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              Login
            </Button>
          ) : (
            <>
            <Avatar />
            <div className='pl-3 right-0'>
              {user?.roles && user.roles.length > 1? 
                (user?.activeRole === ROLES.TRAINER?               
                  <Button 
                  variant="secondary"
                    onClick={switchUserMode}
                    className="w-full p-2 flex justify-center  rounded-xl gap-2 bg-green-700 items-center   text-xs text-foreground  hover:bg-transparent hover:border-2 hover:border-green-700 transition-colors "
                  >
                    <LogOut className="w-7 h-7 font-bold text-green-500" />
                    To User Mode
                  </Button>
                : <Button
                     variant="secondary"
                    onClick={switchUserMode}
                    className="w-full p-2 flex justify-center  rounded-xl gap-1 bg-transparent   items-center   text-xs text-foreground  hover:bg-green-800 hover:border-black hover: transition-colors "
                  >
                    <Award className="w-7 h-7 font-bold text-green-500" />
                     To Trainer Mode
                  </Button>
                ):(
                  user?.activeRole===USER_ROLES.TRAINER?
                    <button
                     onClick={()=>navigate('/user/add-Profile')}
                      className="w-full p-2 flex justify-center  rounded-xl gap-2:bg-transparent   items-center   text-xs text-foreground  hover:bg-green-800 hover:border-black hover: transition-colors "
                    >
                      <User2 className="w-5 h-5 px-1 font-bold text-green-50" />
                      Become a Member
                    </button>
                  :
                  <button
                      onClick={()=>navigate('/trainer/add-Profile')}
                      className="w-full p-2 flex justify-center  rounded-xl gap-2:bg-transparent  items-center   text-xs text-foreground  hover:bg-green-800 hover:border-black hover: transition-colors "
                    >
                      <UserCog2 className="w-5 h-5 px-1 font-bold text-green-50" />
                      Become a Trainer
                    </button>
                )
          }
            </div>
            </>
            
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation - Styled with your 'card' background color */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-border bg-card p-4  flex flex-col px-3 space-y-4 animate-in slide-in-from-top duration-300">
           <SearchBar
              value={query}
              onChange={setQuery}
              onClear={() => setQuery('')}
              onSearch={() => {
                setIsMenuOpen(false);
                navigate(`/sessions?q=${encodeURIComponent(query)}`);
              }}
              placeholder="Search ..."
            />
          {['Sports', 'Fitness',].map((item) => (
            <a
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-lg font-bold text-foreground hover:text-primary transition-colors"
              onClick={() => {
                setIsMenuOpen(false);
                navigate(`/${item.toLowerCase()}`);
              }}
            >
              {item}
            </a>
          ))}
          
          {!isAuthenticated ? (
            <button
              onClick={() => navigate('/login')}
              className="w-full py-3 flex justify-center  rounded-xl gap-2 bg-transparent items-center  text-foreground  hover:bg-primary transition-colors "
            >
              <LogIn className="w-5 h-5 " />
              Login
            </button>
          ) : (
            <div>
              {user?.roles && user.roles.length > 1 && user?.activeRole === ROLES.TRAINER? 
                  <button
                  onClick={switchUserMode}
                  className="w-full py-2 flex justify-center  rounded-xl gap-2 bg-transparent items-center  text-foreground  hover:border hover:border-b-emerald-900 transition-colors "
                >
                  <LogOut className="w-4 h-4 " />
                  To userMode
                </button>
                : <button
                  onClick={switchUserMode}
                  className="w-full py-2 flex justify-center  rounded-xl gap-2 bg-transparent items-center  text-foreground   hover:border hover:border-b-emerald-900 transition-colors "
                >
                  <Award className="w-4 h-4  text-green-500" />
                  To Trainer Mode
                </button>
              }
              <button
                onClick={ToDashboard}
                className="text-md font-medium text-foreground hover:text-primary transition-colors"
              >
                Dashboard
              </button>
              <hr className="my-1 " />
              <button
                onClick={logOut}
                className="flex  items-center justify-center w-full text-md font-medium text-foreground hover:text-amber-700 transition-colors"
              >
                 <LogOut className="w-3 h-3 text-red-500 mx-1" />Logout
              </button>
            </div>
            
          )}
         
        </nav>
      )}
    </header>
  );
};

export default Header;
